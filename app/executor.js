const fs = require("node:fs");
const path = require("node:path");
const { execFile, spawn } = require("node:child_process");
const { promisify } = require("node:util");
const { setTimeout: delay } = require("node:timers/promises");
const { folders, programs, validate } = require("./commands");

const distance = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);

/**
 * Executes validated desktop actions, handles human takeover detection,
 * launches allowed apps/folders, and records screen/clipboard clips.
 */
function createExecutor({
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
  getConfig,
  getEpoch,
  isActive,
  watchEscape,
  onTakeover,
  onFatalError,
  media,
}) {
  let monitor;

  const cursor = () =>
    driver.hypr ? driver.cursor() : screen.getCursorScreenPoint();

  function disarm() {
    clearInterval(monitor);
    monitor = null;
  }

  function arm() {
    disarm();
    let origin,
      reading = false;
    const id = (monitor = setInterval(
      async () => {
        if (reading) return;
        reading = true;
        let current;
        try {
          current = await cursor();
        } catch (e) {
          if (id === monitor) onFatalError(e.message);
          return;
        } finally {
          reading = false;
        }
        if (id !== monitor) return;
        origin ??= current;
        if (windows.isDeckDestroyed()) return disarm();
        if (
          distance(origin, current) > 6 ||
          driver.typing() ||
          windows.isDeckFocused()
        ) {
          onTakeover();
        }
      },
      driver.hypr ? 140 : 45,
    ));
  }

  async function openProgram(name) {
    if (folders.includes(name)) {
      const error = await shellOpenPath(app.getPath(name));
      if (error) throw Error("Could not open the " + name + " folder.");
      return;
    }
    if (linux) return driver.launch(name);
    const target = programs[name][mac ? 0 : 1];
    if (mac) await promisify(execFile)("/usr/bin/open", ["-a", target]);
    else if (target.endsWith(".exe"))
      await new Promise((resolve, reject) => {
        const child = spawn(target, [], { detached: true, stdio: "ignore" });
        child.once("error", reject);
        child.once("spawn", () => {
          child.unref();
          resolve();
        });
      });
    else await shellOpenExternal(target);
  }

  const { shell } = require("electron");
  const shellOpenPath = (p) => shell.openPath(p);
  const shellOpenExternal = (u) => shell.openExternal(u);

  async function act(steps, localOnly = false) {
    disarm();
    if (!localOnly) shortcuts.reset();
    const token = getEpoch();
    const config = getConfig();
    const bounds = driver.hypr
      ? await driver.monitor()
      : windows.primary().bounds;
    const visibility = windows.getVisibility();
    let last = await cursor(),
      result = "";

    const check = async () => {
      const current = await cursor();
      if (token !== getEpoch()) throw Error("Cancelled");
      if (
        distance(last, current) > 5 ||
        windows.isDeckFocused() ||
        driver.typing()
      )
        throw Error("Paused · You took control");
    };

    for (const s of validate(steps)) {
      const a = s.action;
      if (token !== getEpoch()) throw Error("Cancelled");
      if (
        !["label", "line", "box", "clear_marks", "open", "record"].includes(a)
      )
        await check();
      windows.status(a.replaceAll("_", " ") + "…");

      if (a === "clear_marks") {
        windows.clearOverlay();
        result = "HUD cleared";
        continue;
      }
      if (["label", "box", "line"].includes(a)) {
        windows.mark(s);
        continue;
      }
      if (a === "copy_region") {
        const data = await media("crop", s);
        await check();
        const prefix = "data:image/png;base64,";
        if (!data.startsWith(prefix)) throw Error("Expected a PNG screenshot");
        clipboard.writeImage(nativeImage.createFromDataURL(data));
        result = "Screenshot copied";
        continue;
      }
      if (a === "record") {
        const data = await media("record", s.seconds);
        if (token !== getEpoch()) return;
        const file = path.join(
          app.getPath("videos"),
          "JarvisPilot-" + Date.now() + ".webm",
        );
        await fs.promises.writeFile(file, Buffer.from(data));
        result = "Saved " + file;
        continue;
      }
      if (a === "open") {
        await openProgram(s.text);
        if (!localOnly) await delay(220);
        continue;
      }
      if (a === "wait") {
        await delay(400);
        continue;
      }
      if (mac && !systemPreferences.isTrustedAccessibilityClient(false))
        throw Error("Allow Accessibility in Settings to control apps.");

      if (
        s.x != null &&
        (a === "move" || a.includes("click") || a === "scroll")
      ) {
        const p = {
          x:
            bounds.x +
            Math.min(bounds.width - 1, Math.round((s.x * bounds.width) / 1000)),
          y:
            bounds.y +
            Math.min(
              bounds.height - 1,
              Math.round((s.y * bounds.height) / 1000),
            ),
        };
        const start = last;
        const frames = config.slow ? 16 : 1;
        for (let i = 1; i <= frames; i++) {
          await check();
          last = {
            x: Math.round(start.x + ((p.x - start.x) * i) / frames),
            y: Math.round(start.y + ((p.y - start.y) * i) / frames),
          };
          await driver.move(
            mac || driver.hypr ? last : screen.dipToScreenPoint(last),
          );
          if (frames > 1) await delay(12);
        }
        if (a.includes("click")) {
          await delay(15);
          await check();
        }
      }
      if ((a.includes("click") || a === "scroll") && visibility.park(last)) {
        await delay(35);
        await check();
      }
      if (a.includes("click")) {
        await driver.click(
          last,
          a === "right_click" ? "right" : "left",
          a === "double_click" ? 2 : 1,
        );
      }
      if (a === "scroll") await driver.scroll(s.dy);
      if (a === "press") {
        const sendEscape =
          s.text.trim().toLowerCase() === "escape" &&
          globalShortcut.isRegistered("Escape");
        if (sendEscape) globalShortcut.unregister("Escape");
        try {
          await driver.press(s.text);
        } finally {
          if (sendEscape && token === getEpoch() && isActive()) watchEscape();
        }
      }
      if (a === "type") {
        for (const chunk of linux ? [s.text] : s.text.match(/.{1,60}/gsu)) {
          await check();
          await driver.type(chunk);
          await delay(12);
        }
      }
      if (!localOnly) await delay(config.slow ? 250 : 55);
    }
    return result;
  }

  return { arm, disarm, act, cursor };
}

module.exports = { createExecutor };
