const path = require("node:path");
const { Visibility } = require("./visibility");

const DECK_WIDTH = 540;

/**
 * Manages the floating Jarvis Pilot command deck, HUD overlay window,
 * system tray menu, and global summon/escape shortcuts.
 */
function createWindowManager({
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
  onStop,
  onQuit,
}) {
  let deck, overlay, tray, visibility, previous, clearMarks;
  let escapeTime = 0;

  const primary = () => screen.getPrimaryDisplay();

  const ui = (name, data) =>
    deck && !deck.isDestroyed() && deck.webContents.send("ui", name, data);

  const status = (text) => ui("status", text);

  function windowFor(file, options) {
    const win = new BrowserWindow({
      frame: false,
      transparent: true,
      resizable: false,
      hasShadow: false,
      show: false,
      alwaysOnTop: true,
      skipTaskbar: true,
      webPreferences: {
        preload: path.join(__dirname, "preload.js"),
        sandbox: true,
        contextIsolation: true,
        backgroundThrottling: false,
      },
      ...options,
    });
    win.setAlwaysOnTop(true, "floating");
    win.setVisibleOnAllWorkspaces(true, { visibleOnFullScreen: true });
    win.webContents.setWindowOpenHandler(() => ({ action: "deny" }));
    win.webContents.on("will-navigate", (e) => e.preventDefault());
    win.loadFile(path.join(__dirname, file + ".html"));
    return win;
  }

  function position(height) {
    const a = primary().workArea;
    deck.setBounds({
      x: Math.round(a.x + (a.width - DECK_WIDTH) / 2),
      y: a.y + 14,
      width: DECK_WIDTH,
      height,
    });
  }

  function resize(h) {
    if (!deck || deck.isDestroyed()) return;
    const height = Math.max(82, Math.min(680, Math.ceil(h)));
    const bounds = deck.getBounds();
    const area = screen.getDisplayMatching(bounds).workArea;
    const y = Math.max(
      area.y,
      Math.min(bounds.y, area.y + area.height - height),
    );
    if (bounds.height !== height || bounds.y !== y)
      deck.setBounds({ ...bounds, y, width: DECK_WIDTH, height });
  }

  function show() {
    if (visibility) visibility.parked = false;
    if (!deck.isFocused()) previous = driver.active?.();
    deck.show();
    deck.focus();
    ui("focus");
  }

  function hide() {
    onStop();
    deck.hide();
  }

  async function release() {
    if (!deck.isFocused()) return;
    if (driver.hypr) {
      await driver.release();
      return;
    }
    if (linux) {
      deck.hide();
      deck.showInactive();
      return;
    }
    deck.blur();
    if (previous) driver.focus?.(previous);
  }

  function clearOverlay() {
    clearTimeout(clearMarks);
    if (overlay && !overlay.isDestroyed()) {
      overlay.hide();
      overlay.webContents.send("clear");
    }
  }

  function mark(s) {
    if (!overlay.isVisible()) overlay.setBounds(primary().bounds);
    overlay.showInactive();
    overlay.webContents.send("mark", s);
    clearTimeout(clearMarks);
    clearMarks = setTimeout(clearOverlay, 7000);
  }

  function watchEscape(isStillActive) {
    if (!globalShortcut.isRegistered("Escape")) {
      globalShortcut.register("Escape", () => {
        const now = Date.now();
        if (now - escapeTime < 1000) {
          onStop();
          deck.hide();
        } else {
          onStop();
          watchEscape(isStillActive);
          setTimeout(() => {
            if (!isStillActive()) globalShortcut.unregister("Escape");
          }, 1050);
          status("Paused · Esc again to hide");
        }
        escapeTime = now;
      });
    }
  }

  function init() {
    overlay = windowFor("hud", { focusable: false, ...primary().bounds });
    overlay.setIgnoreMouseEvents(true);
    deck = windowFor("deck", {
      width: DECK_WIDTH,
      height: 94,
      ...(mac ? { type: "panel" } : {}),
    });
    visibility = new Visibility(deck);
    position(94);

    if (process.platform === "win32") {
      setInterval(() => {
        if (!deck.isFocused()) previous = driver.active();
      }, 200).unref();
    }

    const toggle = () => {
      if (deck.isFocused()) hide();
      else show();
    };
    const shortcut = globalShortcut.register("Control+Space", toggle)
      ? "Ctrl + Space"
      : globalShortcut.register("Alt+Space", toggle)
        ? "Alt + Space"
        : "Tray only";

    tray = new Tray(
      nativeImage
        .createFromPath(path.join(__dirname, "../assets/tray.png"))
        .resize({ width: 18, height: 18 }),
    );
    tray.setToolTip("Jarvis Pilot");
    tray.setContextMenu(
      Menu.buildFromTemplate([
        { label: "Show Jarvis Pilot", click: show },
        { label: "Clear HUD Overlay", click: clearOverlay },
        { label: "Stop", click: () => onStop() },
        { type: "separator" },
        { label: "Quit Jarvis Pilot", click: () => app.quit() },
      ]),
    );
    tray.on("click", show);

    screen.on("display-metrics-changed", () =>
      position(deck.getBounds().height),
    );
    deck.once("ready-to-show", show);
    deck.on("closed", () => {
      clearTimeout(clearMarks);
      onQuit();
      app.quit();
    });

    return shortcut;
  }

  return {
    init,
    primary,
    getDeck: () => deck,
    getTray: () => tray,
    getVisibility: () => visibility,
    ui,
    status,
    show,
    hide,
    release,
    resize,
    mark,
    clearOverlay,
    watchEscape,
    setToolTip: (tip) => tray?.setToolTip(tip),
    isDeckDestroyed: () => !deck || deck.isDestroyed(),
    isDeckFocused: () =>
      Boolean(deck && !deck.isDestroyed() && deck.isFocused()),
  };
}

module.exports = { createWindowManager, DECK_WIDTH };
