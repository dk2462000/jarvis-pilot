const {
  app,
  BrowserWindow,
  globalShortcut,
  ipcMain,
  screen,
  desktopCapturer,
  session,
  systemPreferences,
  safeStorage,
  clipboard,
  nativeImage,
  shell,
  Menu,
  Tray,
} = require("electron");
const fs = require("node:fs");
const path = require("node:path");
const { setTimeout: delay } = require("node:timers/promises");
const {
  languageCatalog,
  languageCode,
  languageInstructions,
  whisperLanguage,
} = require("./languages");
const { LocalCommands } = require("./commands");
const Live = require("./realtime");
const { Gemini } = require("./gemini");
const LocalVision = require("./local-vision");
const MiniCPM = require("./minicpm");
const { Vercel, gatewayModels } = require("./vercel");
const { ready, discover } = require("./local-services");
const { Subscription, Server } = require("./codex");
const { OpenRouter, catalog } = require("./openrouter");
const {
  availableKey,
  modelSettings,
  credentials,
  readKey,
  saveConfig,
  codexModels,
  liveModels,
  defaults,
} = require("./providers");
const { permissions, requestMicrophone } = require("./permissions");
const { createWindowManager } = require("./windows");
const { createExecutor } = require("./executor");

const linux = process.platform === "linux";
const mac = process.platform === "darwin";
const driver = linux ? require("./linux").linux() : require("./native");
// Keep overlay bounds and input transparency under XWayland while Hyprland handles native Wayland input/capture.
if (driver.hypr) app.commandLine.appendSwitch("ozone-platform", "x11");

const shortcuts = new LocalCommands();
let config = {},
  configPath,
  shortcut,
  auth,
  live,
  voice = false,
  busy = false,
  epoch = 0,
  idleTimer,
  routerList;

const provider = () => config.provider || availableKey(config) || "chatgpt";
const apiKey = () => readKey(provider(), config, safeStorage);
const permissionState = () =>
  permissions(process.platform, systemPreferences, driver.hypr);
const isActive = () => busy || voice;

const windows = createWindowManager({
  app,
  BrowserWindow,
  globalShortcut,
  screen,
  nativeImage,
  Menu,
  Tray,
  driver,
  linux,
  mac,
  onStop: () => stop(),
  onQuit: () => {
    executor.disarm();
    live?.close();
    auth?.close();
  },
});

const ui = (name, data) => windows.ui(name, data);
const status = (text) => windows.status(text);
const watchEscape = () => windows.watchEscape(isActive);

let requestId = 0;
const requests = new Map();
ipcMain.on("result", (_, id, value, error) => requests.get(id)?.(value, error));

async function media(kind, arg) {
  if (driver.hypr && kind !== "record") {
    const output = await driver.monitor();
    let img = nativeImage.createFromBuffer(
      await driver.screenshot(output.name),
    );
    if (img.isEmpty()) throw Error("No screen image from grim.");
    const { width, height } = img.getSize();
    if (kind === "crop") {
      const x = Math.floor((width * arg.x) / 1000),
        y = Math.floor((height * arg.y) / 1000);
      return img
        .crop({
          x,
          y,
          width: Math.max(1, Math.floor((width * arg.w) / 1000)),
          height: Math.max(1, Math.floor((height * arg.h) / 1000)),
        })
        .toDataURL();
    }
    if (Math.max(width, height) > 1440)
      img = img.resize(width >= height ? { width: 1440 } : { height: 1440 });
    return "data:image/jpeg;base64," + img.toJPEG(78).toString("base64");
  }
  return new Promise((resolve, reject) => {
    const id = ++requestId;
    const timer = setTimeout(
      () => requests.get(id)?.(null, "Screen capture timed out."),
      25000,
    );
    requests.set(id, (value, error) => {
      clearTimeout(timer);
      requests.delete(id);
      if (error) reject(Error(error));
      else resolve(value);
    });
    ui("media", { id, kind, arg });
  });
}

function cancel() {
  executor.disarm();
  epoch++;
  ui("cancel");
  windows.clearOverlay();
}

function listeningTip() {
  return liveModels[provider()] || provider() === "minicpm"
    ? "Jarvis Pilot · Sharing screen and microphone"
    : "Jarvis Pilot · Listening";
}

function stop(message = "") {
  shortcuts.reset();
  clearTimeout(idleTimer);
  cancel();
  live?.close();
  live = null;
  voice = busy = false;
  windows.getVisibility()?.restore();
  windows.setToolTip("Jarvis Pilot");
  globalShortcut.unregister("Escape");
  ui("reset");
  status(message);
}

function finish(message) {
  windows.getVisibility()?.restore();
  windows.setToolTip(voice ? listeningTip() : "Jarvis Pilot");
  executor.disarm();
  busy = false;
  status(message);
  ui("busy", false);
  if (!voice) {
    globalShortcut.unregister("Escape");
    ui("release");
    clearTimeout(idleTimer);
    idleTimer = setTimeout(() => {
      live?.close();
      live = null;
    }, 90000);
  }
}

const executor = createExecutor({
  app,
  clipboard,
  nativeImage,
  screen,
  systemPreferences,
  globalShortcut,
  driver,
  linux,
  mac,
  windows,
  shortcuts,
  getConfig: () => config,
  getEpoch: () => epoch,
  isActive,
  watchEscape,
  onTakeover: () => {
    live?.interrupt();
    finish("Paused · You took control");
  },
  onFatalError: (msg) => stop(msg),
  media,
});

async function account(login) {
  auth?.close("Sign-in cancelled.");
  const client = (auth = new Server());
  try {
    const list = async () =>
      codexModels((await client.request("model/list")).data);
    if (await client.account()) return await list();
    if (!login) return [];
    const { authUrl, loginId } = await client.request("account/login/start", {
      type: "chatgpt",
    });
    const url = new URL(authUrl);
    if (url.origin !== "https://auth.openai.com")
      throw Error("Unexpected sign-in location.");
    await new Promise((resolve, reject) => {
      const timer = setTimeout(
        () => reject(Error("Sign-in timed out. Try again.")),
        180000,
      );
      client.onError = (message) => {
        clearTimeout(timer);
        reject(Error(message));
      };
      client.onEvent = ({ method, params }) => {
        if (method !== "account/login/completed" || params.loginId !== loginId)
          return;
        clearTimeout(timer);
        if (params.success) resolve(true);
        else reject(Error("Sign-in was cancelled."));
      };
      shell.openExternal(authUrl).catch((e) => {
        clearTimeout(timer);
        reject(e);
      });
    });
    return await list();
  } finally {
    client.close();
    if (auth === client) auth = null;
  }
}

function settings() {
  return {
    provider: provider(),
    fallbackProvider: availableKey(config) || "gemini",
    defaults,
    models: modelSettings(config),
    liveModels,
    credentials: credentials(config),
    language: languageCode(config.language),
    languages: languageCatalog(),
    preferences: config.preferences || "",
    slow: !!config.slow,
    speed: config.speed || "",
    shortcut,
    autoListen: !!config.autoListen,
    onboarded: !!config.onboarded,
    platform: process.platform,
    hypr: !!driver.hypr,
    permissions: permissionState(),
  };
}

function configured() {
  return Boolean(config.provider || availableKey(config));
}

function connect() {
  if (!configured())
    throw Error(
      "Choose a connection in Settings and save before sharing your screen.",
    );
  clearTimeout(idleTimer);
  if (live) return live;
  const mode = provider();
  const key = apiKey();
  if (mode === "vercel" && !key)
    throw Error("Add your Vercel AI Gateway API key in Settings.");
  if (mode === "openrouter" && !key)
    throw Error("Add your OpenRouter API key in Settings.");
  if (mode === "api" && !key)
    throw Error(
      "Add an OpenAI API key in Settings for voice and screen requests.",
    );
  const Client = {
    chatgpt: Subscription,
    api: Live,
    gemini: Gemini,
    routerlive: Gemini,
    ollama: LocalVision,
    studio: LocalVision,
    minicpm: MiniCPM,
    openrouter: OpenRouter,
    vercel: Vercel,
  }[mode];
  let settled;
  const visibility = windows.getVisibility();
  function prepare() {
    if (visibility.park()) {
      windows.setToolTip(voice ? listeningTip() : "Jarvis Pilot · Working");
      settled = delay(55);
    }
  }
  return (live = new Client(key, {
    prepare,
    provider: mode,
    model: modelSettings(config)[mode],
    speed: config.speed,
    selected: (model) => ui("model", model),
    audioEnabled: !!config.routerAudio,
    language: languageCode(config.language),
    preferences: [languageInstructions(config.language), config.preferences]
      .filter(Boolean)
      .join("\n"),
    cancel,
    shortcuts,
    act: executor.act,
    done: finish,
    preview: () => visibility?.restore(),
    error: (message) => {
      stop(message);
      if (
        mode === "chatgpt" &&
        /Sign in with ChatGPT|available ChatGPT vision model|Codex CLI/.test(
          message,
        )
      )
        ui("reconnect");
    },
    status: (text) => {
      busy = true;
      ui("busy", true);
      watchEscape();
      status(text);
    },
    frame: async (background = false) => {
      const token = epoch;
      if (background !== true) prepare();
      await settled;
      if (token !== epoch) return "";
      return media("frame");
    },
    arm: executor.arm,
  }));
}

const openMicrophone = () =>
  shell.openExternal(
    "x-apple.systempreferences:com.apple.preference.security?Privacy_Microphone",
  );

ipcMain.handle("account", (_, login) => account(login));
ipcMain.handle("settings", settings);
ipcMain.handle("localModels", (_, id) => discover(id));
ipcMain.handle("localGuide", () =>
  shell.openExternal(path.join(__dirname, "../docs/local.md")),
);
ipcMain.handle("gatewayModels", async () => {
  const [models, speech] = await Promise.all([
    gatewayModels().catch(() => []),
    ready("whisper").then(
      () => true,
      () => false,
    ),
  ]);
  return { models, speech };
});
ipcMain.handle("routerModels", async () => {
  routerList = await catalog();
  return routerList;
});
ipcMain.handle("permissions", async (_, action) => {
  if (action === "input" && mac) {
    systemPreferences.isTrustedAccessibilityClient(true);
    if (!systemPreferences.isTrustedAccessibilityClient(false))
      shell.openExternal(
        "x-apple.systempreferences:com.apple.preference.security?Privacy_Accessibility",
      );
  }
  if (action === "screen" && mac)
    shell.openExternal(
      "x-apple.systempreferences:com.apple.preference.security?Privacy_ScreenCapture",
    );
  if (action === "mic" && mac)
    await requestMicrophone(systemPreferences, openMicrophone);
  if (action === "mic" && process.platform === "win32")
    shell.openExternal("ms-settings:privacy-microphone");
  if (action === "help" && linux)
    shell.openExternal(path.join(__dirname, "../docs/linux.md"));
  return permissionState();
});
ipcMain.handle("testScreen", async () => {
  if (driver.hypr) {
    const output = await driver.monitor();
    if (!(await driver.screenshot(output.name)).length)
      throw Error("No screen image from grim.");
    return true;
  }
  return false;
});
ipcMain.handle("getKey", (_, id) => {
  if (id === "vercel")
    return shell.openExternal(
      "https://vercel.com/d?to=%2F%5Bteam%5D%2F%7E%2Fai-gateway%2Fapi-keys&title=AI+Gateway+API+Keys",
    );
  if (id === "gemini")
    return shell.openExternal("https://aistudio.google.com/apikey");
  if (id === "routerlive" || id === "openrouter")
    return shell.openExternal("https://openrouter.ai/settings/keys");
  if (id === "api")
    return shell.openExternal("https://platform.openai.com/api-keys");
});
ipcMain.handle("save", (_, prefs) => {
  const next = saveConfig(config, prefs, safeStorage);
  if (prefs.provider === "openrouter") {
    const entry = routerList?.find((m) => m.id === prefs.model);
    next.routerAudio = entry?.audio ?? prefs.model === defaults.openrouter;
    if (!next.routerAudio) next.autoListen = false;
  }
  fs.writeFileSync(configPath, JSON.stringify(next), { mode: 0o600 });
  config = next;
  stop();
  return settings();
});

ipcMain.on("resize", (_, h) => windows.resize(h));
ipcMain.on("stop", () => stop());
ipcMain.on("hide", () => windows.hide());
ipcMain.on("audio", (_, bytes) => {
  if (voice) live?.audio(bytes);
});

ipcMain.handle("voice", async (_, automatic = false) => {
  const requested = epoch;
  if (
    ["studio", "ollama", "vercel"].includes(provider()) &&
    !whisperLanguage(config.language)
  )
    throw Error(
      "Whisper cannot transcribe this language. Use text or change your connection or language.",
    );
  if (provider() === "api" && !apiKey())
    throw Error("Add an OpenAI API key in Settings first.");
  if (mac)
    await requestMicrophone(
      systemPreferences,
      automatic ? null : openMicrophone,
    );
  if (requested !== epoch) return;
  let client;
  try {
    client = connect();
  } catch (e) {
    if (provider() === "chatgpt") ui("reconnect");
    throw e;
  }
  if (requested !== epoch) return;
  if (client.voiceReady) {
    watchEscape();
    ui("busy", true);
    status(
      provider() === "chatgpt"
        ? "Connecting to ChatGPT…"
        : liveModels[provider()]
          ? "Connecting to Gemini Live…"
          : provider() === "openrouter"
            ? "Preparing OpenRouter…"
            : provider() === "minicpm"
              ? "Loading MiniCPM Live…"
              : "Checking local Whisper…",
    );
    await client.voiceReady();
  }
  if (requested !== epoch) return;
  await windows.release();
  if (requested !== epoch) return;
  voice = true;
  ui("busy", false);
  windows.setToolTip(listeningTip());
  watchEscape();
  status("Listening…");
  return { capture: !driver.hypr, rate: client.rate || 24000 };
});

ipcMain.on("warm", () => {
  if (!configured() || provider() !== "chatgpt" || live || busy || voice)
    return;
  try {
    const candidate = connect();
    const report = candidate.error;
    candidate.error = (message) => {
      if (busy || voice) report(message);
      else if (live === candidate) {
        live = null;
        if (
          /Sign in with ChatGPT|available ChatGPT vision model|Codex CLI/.test(
            message,
          )
        )
          ui("reconnect");
      }
    };
    idleTimer = setTimeout(() => {
      if (live === candidate) {
        candidate.close();
        live = null;
      }
    }, 90000);
  } catch (e) {
    if (/Codex CLI/.test(e.message)) ui("reconnect");
  }
});

ipcMain.on("command", async (_, input) => {
  if (!input.trim()) return;
  const step = shortcuts.match(input, config.language);
  if (!step && !configured()) {
    ui("setup", input);
    return;
  }
  if (live) live.interrupt();
  else cancel();
  watchEscape();
  clearTimeout(idleTimer);
  const token = epoch;
  busy = true;
  ui("busy", true);
  try {
    await windows.release();
    if (token !== epoch) return;

    if (step) {
      if (
        !["label", "clear_marks", "open", "record", "copy_region"].includes(
          step.action,
        )
      )
        await delay(35);
      if (token !== epoch) return;
      const result = await executor.act([step], true);
      if (token === epoch) {
        shortcuts.completed(step);
        finish(result || "Done");
      }
    } else {
      const client = connect();
      await client.ask(input).catch((e) => client.fail(e.message));
    }
  } catch (e) {
    if (token === epoch) stop(e.message);
  }
});

if (!app.requestSingleInstanceLock() || process.argv.includes("--stop"))
  app.quit();
else {
  app.whenReady().then(() => {
    configPath = path.join(app.getPath("userData"), "preferences.json");
    if (fs.existsSync(configPath)) {
      try {
        const saved = JSON.parse(fs.readFileSync(configPath, "utf8"));
        if (saved && typeof saved === "object") config = saved;
      } catch {
        console.warn("Could not read preferences. Using defaults.");
      }
    }
    session.defaultSession.setDisplayMediaRequestHandler(
      async (req, callback) => {
        const deck = windows.getDeck();
        if (req.frame !== deck.webContents.mainFrame) return callback({});
        try {
          const sources = await desktopCapturer.getSources({
            types: ["screen"],
            thumbnailSize: { width: 0, height: 0 },
          });
          const video =
            sources.find(
              (s) => s.display_id === String(windows.primary().id),
            ) || (sources.length === 1 ? sources[0] : null);
          callback(video ? { video } : {});
        } catch {
          callback({});
        }
      },
    );
    shortcut = windows.init();
    app.on("activate", windows.show);
    app.on("second-instance", (_, argv) => {
      if (argv.includes("--stop")) windows.hide();
      else windows.show();
    });
  });
}

app.on("will-quit", () => {
  live?.close();
  auth?.close();
  globalShortcut.unregisterAll();
});
