// Renders a realistic 1600x900 desktop screen-recording demo of Jarvis Pilot
// driving live browser & terminal windows with real Command Deck & HUD overlay DOM.
const { app, BrowserWindow, nativeTheme } = require("electron");
const { execFileSync } = require("node:child_process");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { setTimeout: wait } = require("node:timers/promises");

const userDir = fs.mkdtempSync(path.join(os.tmpdir(), "jarvis-pilot-demo-"));
const framesDir = fs.mkdtempSync(path.join(os.tmpdir(), "jarvis-demo-frames-"));
app.setPath("userData", userDir);

for (const key of [
  "OPENAI_API_KEY",
  "AI_GATEWAY_API_KEY",
  "OPENROUTER_API_KEY",
  "GEMINI_API_KEY",
  "HYPRLAND_INSTANCE_SIGNATURE",
  "JARVIS_MODEL",
])
  delete process.env[key];

require("../app/codex").Server = class {
  async account() {
    return true;
  }
  async request() {
    return {
      data: [
        {
          model: "gpt-6.3-astra",
          serviceTiers: [{ id: "priority", name: "Fast" }],
          inputModalities: ["image", "audio"],
          isDefault: true,
        },
      ],
    };
  }
  close() {}
};

require("../app/main");

const outputPath = path.resolve(
  __dirname,
  "../docs/demo/jarvis-pilot-demo.mp4",
);
fs.mkdirSync(path.dirname(outputPath), { recursive: true });

const desktopHTML = (logoUrl, trayUrl) => `<!doctype html>
<html>
<head>
<meta charset="utf-8" />
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  [hidden] { display: none !important; }
  body {
    width: 1600px; height: 900px; overflow: hidden; position: relative;
    font-family: -apple-system, BlinkMacSystemFont, "SF Pro Text", "Segoe UI", sans-serif;
    background:
      radial-gradient(circle at 18% 22%, #1d4ed8 0%, transparent 45%),
      radial-gradient(circle at 82% 28%, #0e7490 0%, transparent 48%),
      radial-gradient(circle at 55% 85%, #312e81 0%, transparent 55%),
      linear-gradient(135deg, #070d1f 0%, #0f1b38 50%, #091426 100%);
    color: #e2e8f0;
  }
  /* Subtle macOS-style menu bar */
  .menubar {
    position: absolute; top: 0; left: 0; right: 0; height: 28px;
    background: rgba(10, 16, 30, 0.72); backdrop-filter: blur(20px);
    border-bottom: 1px solid rgba(255,255,255,0.08);
    display: flex; align-items: center; justify-content: space-between;
    padding: 0 16px; font-size: 12.5px; color: #f1f5f9; z-index: 5;
  }
  .menubar .left, .menubar .right { display: flex; align-items: center; gap: 16px; }
  .menubar .bold { font-weight: 700; }
  .menubar .dim { opacity: 0.85; }
  .tray-icon { width: 15px; height: 15px; border-radius: 3px; vertical-align: middle; }

  /* Realistic Chrome Browser Window */
  .window {
    position: absolute; border-radius: 14px; overflow: hidden;
    box-shadow: 0 28px 70px rgba(0,0,0,0.58), 0 0 0 1px rgba(255,255,255,0.12);
    background: #141923;
  }
  #browser { left: 110px; top: 96px; width: 1180px; height: 690px; }
  .chrome-top {
    background: #1f2633; padding: 10px 14px 0;
    border-bottom: 1px solid rgba(255,255,255,0.08);
  }
  .tab-row { display: flex; align-items: center; gap: 10px; margin-bottom: 8px; }
  .lights { display: flex; gap: 7px; margin-right: 8px; }
  .light { width: 12px; height: 12px; border-radius: 50%; }
  .r { background: #ff5f57; } .y { background: #febc2e; } .g { background: #28c840; }
  .tab {
    padding: 7px 14px; border-radius: 9px 9px 0 0; font-size: 12px; color: #94a3b8;
    background: transparent; display: flex; align-items: center; gap: 7px;
  }
  .tab.active { background: #2b3446; color: #f8fafc; font-weight: 500; }
  .addr-row {
    display: flex; align-items: center; gap: 10px; padding: 6px 2px 10px;
  }
  .nav-btns { display: flex; gap: 10px; color: #94a3b8; font-size: 14px; }
  .urlbar {
    flex: 1; background: #131822; border-radius: 999px; padding: 6px 14px;
    font-size: 12.5px; color: #cbd5e1; border: 1px solid rgba(255,255,255,0.08);
  }

  /* Tab 1: Video Call UI */
  #meetPage {
    height: 604px; background: #111318; display: flex; flex-direction: column;
    justify-content: space-between; padding: 20px 24px;
  }
  .meet-grid {
    display: grid; grid-template-columns: 1fr 1fr; gap: 16px; flex: 1;
  }
  .tile {
    background: linear-gradient(160deg, #1b2230, #151a24); border-radius: 14px;
    border: 1px solid rgba(255,255,255,0.07); position: relative;
    display: flex; flex-direction: column; align-items: center; justify-content: center;
  }
  .tile.speaking { border: 2px solid #38bdf8; box-shadow: 0 0 0 1px rgba(56,189,248,0.25); }
  .avatar {
    width: 78px; height: 78px; border-radius: 50%; display: grid; place-items: center;
    font-size: 26px; font-weight: 700; color: white; margin-bottom: 10px;
  }
  .tile-name {
    position: absolute; left: 14px; bottom: 12px; font-size: 12.5px; font-weight: 500;
    background: rgba(0,0,0,0.48); padding: 4px 10px; border-radius: 6px;
  }
  .meet-bar {
    display: flex; align-items: center; justify-content: space-between; padding-top: 16px;
  }
  .meet-time { font-size: 13px; color: #cbd5e1; font-weight: 500; }
  .meet-controls { display: flex; gap: 12px; }
  .mbtn {
    width: 44px; height: 44px; border-radius: 50%; background: #2b303c;
    display: grid; place-items: center; color: #f8fafc; font-size: 16px;
    border: 1px solid rgba(255,255,255,0.08);
  }
  .mbtn.muted { background: #dc2626; border-color: #ef4444; }
  .mbtn.end { width: 62px; border-radius: 22px; background: #ea4335; font-size: 13px; font-weight: 600; }

  /* Tab 2: Store / Product Page */
  #storePage {
    height: 604px; overflow: hidden; background: #f8fafc; color: #0f172a; position: relative;
  }
  .store-scroll { padding: 26px 42px; transform: translateY(0px); }
  .store-nav {
    display: flex; justify-content: space-between; align-items: center;
    padding-bottom: 18px; border-bottom: 1px solid #e2e8f0; margin-bottom: 24px;
  }
  .store-brand { font-weight: 800; font-size: 18px; letter-spacing: -0.5px; }
  .cart-pill {
    background: #0f172a; color: white; padding: 6px 14px; border-radius: 999px;
    font-size: 12.5px; font-weight: 600;
  }
  .product-hero { display: grid; grid-template-columns: 360px 1fr; gap: 36px; margin-bottom: 34px; }
  .product-img {
    height: 290px; border-radius: 16px;
    background: radial-gradient(circle at 35% 30%, #e0f2fe, #cbd5e1);
    display: grid; place-items: center; border: 1px solid #e2e8f0;
  }
  .product-info h1 { font-size: 26px; font-weight: 750; margin-bottom: 8px; }
  .rating { color: #d97706; font-size: 14px; font-weight: 600; margin-bottom: 12px; }
  .price { font-size: 24px; font-weight: 700; margin-bottom: 14px; }
  .desc { color: #475569; font-size: 14px; line-height: 1.55; margin-bottom: 20px; }
  .buy-row { display: flex; gap: 12px; align-items: center; }
  .btn-cart {
    background: #0284c7; color: white; padding: 12px 24px; border-radius: 10px;
    font-weight: 600; font-size: 14px; transition: all 0.15s;
  }
  .btn-cart.hover { background: #0369a1; transform: scale(1.02); }
  .btn-cart.added { background: #059669; }
  .reviews-sec { border-top: 1px solid #e2e8f0; padding-top: 22px; }
  .reviews-sec h2 { font-size: 18px; margin-bottom: 14px; }
  .rev-card {
    background: white; border: 1px solid #e2e8f0; border-radius: 12px;
    padding: 14px 18px; margin-bottom: 12px;
  }
  .rev-card strong { display: block; font-size: 13.5px; margin-bottom: 4px; }
  .rev-card p { font-size: 13px; color: #475569; }

  /* Realistic macOS Terminal Window */
  #terminal {
    right: 76px; bottom: 96px; width: 680px; height: 360px;
    background: rgba(11, 16, 28, 0.96); display: none; flex-direction: column;
    z-index: 4;
  }
  .term-head {
    height: 34px; background: #1e293b; display: flex; align-items: center;
    padding: 0 12px; border-bottom: 1px solid rgba(255,255,255,0.08);
  }
  .term-title { flex: 1; text-align: center; font-size: 12px; color: #cbd5e1; font-weight: 500; }
  .term-body {
    padding: 14px 16px; font: 13px/1.55 "SF Mono", Menlo, monospace; color: #e2e8f0;
    white-space: pre-wrap;
  }
  .term-green { color: #34d399; }
  .term-cyan { color: #22d3ee; }

  /* Realistic macOS Dock */
  .dock {
    position: absolute; bottom: 10px; left: 50%; transform: translateX(-50%);
    background: rgba(15, 23, 42, 0.65); backdrop-filter: blur(22px);
    border: 1px solid rgba(255,255,255,0.16); border-radius: 18px;
    padding: 6px 10px; display: flex; gap: 10px; align-items: center; z-index: 5;
  }
  .dock-item {
    width: 44px; height: 44px; border-radius: 11px; display: grid; place-items: center;
    font-size: 18px; font-weight: 700; color: white;
    box-shadow: 0 4px 10px rgba(0,0,0,0.35);
  }
  .dock-item img { width: 44px; height: 44px; border-radius: 11px; }
</style>
</head>
<body>
  <div class="menubar">
    <div class="left">
      <span class="bold"></span>
      <span class="bold" id="appMenu">Google Chrome</span>
      <span class="dim">File</span><span class="dim">Edit</span><span class="dim">View</span>
      <span class="dim">History</span><span class="dim">Bookmarks</span><span class="dim">Window</span>
    </div>
    <div class="right">
      <img class="tray-icon" src="${trayUrl}" />
      <span class="dim">Wi-Fi</span>
      <span class="dim">96%</span>
      <span>Mon Dec 14 &nbsp;10:24 PM</span>
    </div>
  </div>

  <div class="window" id="browser">
    <div class="chrome-top">
      <div class="tab-row">
        <div class="lights"><span class="light r"></span><span class="light y"></span><span class="light g"></span></div>
        <div class="tab active" id="tabMeet"><span>📹</span> Design Sync · Meet</div>
        <div class="tab" id="tabStore"><span>🎧</span> Studio Pro Headphones · Shop</div>
      </div>
      <div class="addr-row">
        <div class="nav-btns"><span>←</span><span>→</span><span>↻</span></div>
        <div class="urlbar" id="urlText">https://meet.example.com/design-sync</div>
      </div>
    </div>

    <div id="meetPage">
      <div class="meet-grid">
        <div class="tile speaking">
          <div class="avatar" style="background:linear-gradient(135deg,#0ea5e9,#2563eb)">DK</div>
          <div class="tile-name">Deep Kapadia (You)</div>
        </div>
        <div class="tile">
          <div class="avatar" style="background:linear-gradient(135deg,#10b981,#059669)">AL</div>
          <div class="tile-name">Alex Lin</div>
        </div>
        <div class="tile">
          <div class="avatar" style="background:linear-gradient(135deg,#8b5cf6,#6d28d9)">SR</div>
          <div class="tile-name">Maya Patel</div>
        </div>
        <div class="tile">
          <div class="avatar" style="background:linear-gradient(135deg,#f59e0b,#d97706)">JK</div>
          <div class="tile-name">Jordan Kim</div>
        </div>
      </div>
      <div class="meet-bar">
        <div class="meet-time">10:24 PM &nbsp;|&nbsp; design-sync-q4</div>
        <div class="meet-controls">
          <div class="mbtn" id="micBtn" title="Mute">🎙️</div>
          <div class="mbtn">📷</div>
          <div class="mbtn">💬</div>
          <div class="mbtn">🖥️</div>
          <div class="mbtn end">Leave</div>
        </div>
        <div class="meet-time">4 participants</div>
      </div>
    </div>

    <div id="storePage" hidden>
      <div class="store-scroll" id="storeScroll">
        <div class="store-nav">
          <div class="store-brand">ACOUSTIC LABS</div>
          <div class="cart-pill" id="cartBadge">Cart (0)</div>
        </div>
        <div class="product-hero">
          <div class="product-img">
            <svg width="150" height="150" viewBox="0 0 120 120" fill="none">
              <path d="M26 66v-8a34 34 0 0 1 68 0v8" stroke="#0f172a" stroke-width="8" stroke-linecap="round"/>
              <rect x="16" y="62" width="20" height="34" rx="8" fill="#0284c7"/>
              <rect x="84" y="62" width="20" height="34" rx="8" fill="#0284c7"/>
            </svg>
          </div>
          <div class="product-info">
            <h1>Studio Pro ANC Wireless</h1>
            <div class="rating">★★★★★ 4.9 (1,420 reviews)</div>
            <div class="price">$349.00</div>
            <p class="desc">Lossless spatial audio, 48-hour battery life, adaptive noise cancellation, and multipoint Bluetooth 5.4.</p>
            <div class="buy-row">
              <div class="btn-cart" id="addToCart">Add to Cart</div>
            </div>
          </div>
        </div>
        <div class="reviews-sec">
          <h2>Customer Reviews</h2>
          <div class="rev-card">
            <strong>★★★★★ Incredible clarity and comfort</strong>
            <p>Wore them on a 9-hour flight. Noise cancellation blocks cabin hum completely.</p>
          </div>
          <div class="rev-card">
            <strong>★★★★★ Best desk headphones I own</strong>
            <p>Seamless switching between MacBook and phone with crisp mic pickup on calls.</p>
          </div>
        </div>
      </div>
    </div>
  </div>

  <div class="window" id="terminal">
    <div class="term-head">
      <div class="lights"><span class="light r"></span><span class="light y"></span><span class="light g"></span></div>
      <div class="term-title">deepkapadia — jarvis-pilot — zsh</div>
    </div>
    <div class="term-body" id="termBody"></div>
  </div>

  <div class="dock">
    <div class="dock-item" style="background:linear-gradient(180deg,#38bdf8,#0284c7)">F</div>
    <div class="dock-item" style="background:linear-gradient(180deg,#f8fafc,#cbd5e1);color:#0f172a">C</div>
    <div class="dock-item" style="background:#1e293b;border:1px solid #475569">&gt;_</div>
    <div class="dock-item" style="background:linear-gradient(180deg,#fde047,#eab308);color:#1e293b">N</div>
    <div class="dock-item"><img src="${logoUrl}" /></div>
  </div>

  <script>
    window.__desktop = {
      showMeet() {
        document.getElementById("tabMeet").classList.add("active");
        document.getElementById("tabStore").classList.remove("active");
        document.getElementById("meetPage").hidden = false;
        document.getElementById("storePage").hidden = true;
        document.getElementById("urlText").textContent = "https://meet.example.com/design-sync";
        document.getElementById("appMenu").textContent = "Google Chrome";
      },
      showStore() {
        document.getElementById("tabStore").classList.add("active");
        document.getElementById("tabMeet").classList.remove("active");
        document.getElementById("meetPage").hidden = true;
        document.getElementById("storePage").hidden = false;
        document.getElementById("urlText").textContent = "https://acousticlabs.example.com/studio-pro";
        document.getElementById("appMenu").textContent = "Google Chrome";
      },
      scrollStore(y) {
        document.getElementById("storeScroll").style.transform = "translateY(" + (-y) + "px)";
      },
      hoverCart(on) {
        document.getElementById("addToCart").classList.toggle("hover", on);
      },
      clickCart() {
        const btn = document.getElementById("addToCart");
        btn.classList.remove("hover");
        btn.classList.add("added");
        btn.textContent = "Added to Cart ✓";
        document.getElementById("cartBadge").textContent = "Cart (1)";
      },
      toggleMute() {
        const btn = document.getElementById("micBtn");
        btn.classList.add("muted");
        btn.textContent = "🔇";
      },
      openTerminal() {
        document.getElementById("terminal").style.display = "flex";
        document.getElementById("appMenu").textContent = "Terminal";
      },
      setTermText(html) {
        document.getElementById("termBody").innerHTML = html;
      },
      micCoords() {
        const r = document.getElementById("micBtn").getBoundingClientRect();
        return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
      },
      cartCoords() {
        const r = document.getElementById("addToCart").getBoundingClientRect();
        return {
          x: r.left + r.width / 2,
          y: r.top + r.height / 2,
          left: r.left,
          top: r.top,
          width: r.width,
          height: r.height,
        };
      },
    };
  </script>
</body>
</html>`;

app
  .whenReady()
  .then(async () => {
    nativeTheme.themeSource = "dark";
    await wait(900);

    const deck = BrowserWindow.getAllWindows().find((w) =>
      w.webContents.getURL().endsWith("deck.html"),
    );
    const hud = BrowserWindow.getAllWindows().find((w) =>
      w.webContents.getURL().endsWith("hud.html"),
    );

    const logoUrl =
      "data:image/png;base64," +
      fs
        .readFileSync(path.resolve(__dirname, "../assets/logo.png"))
        .toString("base64");
    const trayUrl =
      "data:image/png;base64," +
      fs
        .readFileSync(path.resolve(__dirname, "../assets/tray.png"))
        .toString("base64");

    const desktopWin = new BrowserWindow({
      width: 1600,
      height: 900,
      show: false,
      frame: false,
      webPreferences: { offscreen: false },
    });
    await desktopWin.loadURL(
      "data:text/html;charset=utf-8," +
        encodeURIComponent(desktopHTML(logoUrl, trayUrl)),
    );

    // Resize HUD to 1600x900 so placeLabel positions match the 1600x900 desktop
    hud.setBounds({ x: 0, y: 0, width: 1600, height: 900 });
    await deck.webContents.executeJavaScript(
      'closeSettings();displayModel("chatgpt","gpt-6.3-astra");input.value="";refresh();input.blur()',
    );
    await wait(250);

    const micPos = await desktopWin.webContents.executeJavaScript(
      "window.__desktop.micCoords()",
    );
    const micNorm = {
      x: Math.round((micPos.x / 1600) * 1000),
      y: Math.round((micPos.y / 900) * 1000),
    };

    const compWin = new BrowserWindow({
      width: 1600,
      height: 900,
      show: false,
      webPreferences: { offscreen: false },
    });
    await compWin.loadURL("about:blank");
    await compWin.webContents.executeJavaScript(`
      const c = document.createElement("canvas");
      c.width = 1600; c.height = 900;
      window.__ctx = c.getContext("2d");
      const loadImg = (src) => new Promise((res, rej) => {
        const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = src;
      });
      window.__compose = async (deskSrc, deckSrc, hudSrc, deckBounds, cursor, ripple) => {
        const ctx = window.__ctx;
        const [desk, dk, hd] = await Promise.all([
          loadImg(deskSrc),
          deckSrc ? loadImg(deckSrc) : null,
          hudSrc ? loadImg(hudSrc) : null,
        ]);
        ctx.clearRect(0, 0, 1600, 900);
        ctx.drawImage(desk, 0, 0, 1600, 900);
        if (hd) ctx.drawImage(hd, 0, 0, 1600, 900);
        if (dk) {
          // Clip outer transparent window padding to keep crisp rounded corners
          const w = deckBounds.width, h = deckBounds.height;
          const x = Math.round((1600 - w) / 2), y = 34;
          ctx.save();
          ctx.beginPath();
          ctx.roundRect(x + 14, y + 10, w - 28, h - 28, 20);
          ctx.clip();
          ctx.drawImage(dk, x, y, w, h);
          ctx.restore();
        }
        if (ripple > 0) {
          ctx.beginPath();
          ctx.arc(cursor.x, cursor.y, 10 + (1 - ripple) * 28, 0, Math.PI * 2);
          ctx.strokeStyle = "rgba(34, 211, 238, " + ripple + ")";
          ctx.lineWidth = 2.5;
          ctx.stroke();
        }
        if (cursor) {
          const { x, y } = cursor;
          ctx.save();
          ctx.shadowColor = "rgba(0,0,0,0.45)";
          ctx.shadowBlur = 4;
          ctx.beginPath();
          ctx.moveTo(x, y); ctx.lineTo(x + 15, y + 14); ctx.lineTo(x + 7, y + 15);
          ctx.lineTo(x + 10, y + 25); ctx.lineTo(x + 5, y + 27); ctx.lineTo(x + 2, y + 17);
          ctx.lineTo(x - 3, y + 22); ctx.closePath();
          ctx.fillStyle = "#ffffff"; ctx.fill();
          ctx.strokeStyle = "#0f172a"; ctx.lineWidth = 1.4; ctx.stroke();
          ctx.restore();
        }
        return ctx.canvas.toDataURL("image/png");
      };
      true;
    `);

    const fps = 24;
    const totalFrames = 384; // 16 seconds @ 24fps
    const typeCmd = (str, startF, endF, f) => {
      if (f < startF) return "";
      const n = Math.min(
        str.length,
        Math.floor(((f - startF) / (endF - startF)) * str.length) + 1,
      );
      return str.slice(0, n);
    };

    let lastDeckKey = "";
    let cachedDeckUrl = null;
    let cachedDeckBounds = null;
    let cachedHudUrl = null;
    let hudState = "none";

    const updateHud = async (nextState) => {
      if (nextState === hudState) return;
      hudState = nextState;
      if (nextState === "none") {
        await hud.webContents.executeJavaScript(
          "document.body.replaceChildren()",
        );
        cachedHudUrl = null;
        return;
      }
      if (nextState === "mic") {
        await hud.webContents.executeJavaScript(`(() => {
          document.body.replaceChildren();
          const el = document.createElement("div");
          el.className = "label";
          el.style.left = "${micNorm.x / 10}vw";
          el.style.top = "${((micPos.y - 24) / 900) * 100}vh";
          document.body.append(el);
          placeLabel(el, { x: ${micNorm.x}, y: ${Math.round(((micPos.y - 24) / 900) * 1000)}, text: "Mute mic" });
        })()`);
      } else if (nextState === "cart") {
        await hud.webContents.executeJavaScript(`(() => {
          document.body.replaceChildren();
          const box = document.createElement("div");
          box.className = "box";
          Object.assign(box.style, {
            left: "${((cartPos.left - 6) / 1600) * 100}vw",
            top: "${((cartPos.top - 6) / 900) * 100}vh",
            width: "${((cartPos.width + 12) / 1600) * 100}vw",
            height: "${((cartPos.height + 12) / 900) * 100}vh",
          });
          const tag = document.createElement("span");
          tag.textContent = "Add to Cart";
          box.append(tag);
          document.body.append(box);
        })()`);
      }
      await wait(120);
      cachedHudUrl = (await hud.webContents.capturePage()).toDataURL();
    };

    const setDeckState = async (key, code) => {
      if (key === lastDeckKey) return;
      lastDeckKey = key;
      await deck.webContents.executeJavaScript(code);
      await wait(90);
      cachedDeckBounds = deck.getBounds();
      cachedDeckUrl = (await deck.webContents.capturePage()).toDataURL();
    };

    const cartPos = await desktopWin.webContents.executeJavaScript(
      "(window.__desktop.showStore(), window.__desktop.cartCoords())",
    );
    await desktopWin.webContents.executeJavaScript(
      "window.__desktop.showMeet()",
    );

    let curX = 480,
      curY = 380,
      mutedDone = false,
      cartDone = false,
      storeShown = false;
    const ease = (x) =>
      x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
    const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));

    for (let f = 0; f < totalFrames; f++) {
      const t = f / fps;
      let ripple = 0;
      let hideDeck = false;

      // Scene A (0 - 5.2s): Meet call -> "label Mute mic" -> HUD pin -> click Mute
      if (t < 5.2) {
        if (t < 0.6) {
          await setDeckState(
            "idle",
            'input.value="";voice=false;refresh();status("")',
          );
        } else if (t < 2.2) {
          const txt = typeCmd("label Mute mic", 18, 62, f);
          await setDeckState(
            "type1-" + txt.length,
            `input.value=${JSON.stringify(txt)};refresh()`,
          );
        } else if (t < 3.6) {
          await setDeckState(
            "done1",
            'input.value="";refresh();status("Done")',
          );
          await updateHud("mic");
        } else {
          const p = ease(clamp((t - 3.6) / 0.8));
          curX = 480 + (micPos.x - 480) * p;
          curY = 380 + (micPos.y - 380) * p;
          if (t >= 4.45 && t < 4.9) {
            ripple = clamp(1 - (t - 4.45) / 0.45);
            if (!mutedDone && t >= 4.5) {
              mutedDone = true;
              await desktopWin.webContents.executeJavaScript(
                "window.__desktop.toggleMute()",
              );
              await updateHud("none");
            }
          }
        }
      }
      // Scene B (5.2 - 10.6s): Switch to Store -> Voice "Add to Cart" -> click -> "Scroll down"
      else if (t < 10.6) {
        if (!storeShown) {
          storeShown = true;
          await desktopWin.webContents.executeJavaScript(
            "window.__desktop.showStore()",
          );
        }
        if (t < 7.6) {
          // Capture live pulsing voice waves every 4 frames
          await setDeckState(
            "voice-" + Math.floor(f / 4),
            'input.value="";voice=true;refresh();status("Listening…")',
          );
          if (t > 6.2 && !cartDone) await updateHud("cart");
          if (t > 6.3) {
            const p = ease(clamp((t - 6.3) / 0.8));
            curX = micPos.x + (cartPos.x - micPos.x) * p;
            curY = micPos.y + (cartPos.y - micPos.y) * p;
          }
          if (t > 7.1 && !cartDone)
            await desktopWin.webContents.executeJavaScript(
              "window.__desktop.hoverCart(true); void 0;",
            );
          if (t >= 7.2 && t < 7.6) {
            ripple = clamp(1 - (t - 7.2) / 0.4);
            if (!cartDone && t >= 7.25) {
              cartDone = true;
              await desktopWin.webContents.executeJavaScript(
                "window.__desktop.clickCart()",
              );
              await updateHud("none");
            }
          }
        } else {
          await setDeckState(
            "voice-scroll-" + Math.floor(f / 4),
            'voice=true;refresh();status("Scroll down → Done")',
          );
          const sp = ease(clamp((t - 8.0) / 1.4));
          await desktopWin.webContents.executeJavaScript(
            `window.__desktop.scrollStore(${Math.round(sp * 230)})`,
          );
        }
      }
      // Scene C (10.6 - 16.0s): "open terminal" -> "type npm run check" -> "clear hud"
      else {
        if (t < 12.1) {
          const txt = typeCmd(
            "open terminal",
            Math.round(10.6 * fps),
            Math.round(11.8 * fps),
            f,
          );
          await setDeckState(
            "term-open-" + txt.length,
            `voice=false;input.value=${JSON.stringify(txt)};refresh()`,
          );
        } else if (t < 12.6) {
          await desktopWin.webContents.executeJavaScript(
            "window.__desktop.openTerminal()",
          );
          await desktopWin.webContents.executeJavaScript(
            'window.__desktop.setTermText(`<span class="term-cyan">~/jarvis-pilot</span> % `)',
          );
          await setDeckState(
            "term-done",
            'input.value="";refresh();status("Done")',
          );
        } else if (t < 14.3) {
          const txt = typeCmd(
            "type npm run check",
            Math.round(12.6 * fps),
            Math.round(14.0 * fps),
            f,
          );
          await setDeckState(
            "type-cmd-" + txt.length,
            `input.value=${JSON.stringify(txt)};refresh()`,
          );
        } else {
          const typed = typeCmd(
            "npm run check",
            Math.round(14.3 * fps),
            Math.round(14.9 * fps),
            f,
          );
          const finished = t >= 15.1;
          const out = finished
            ? `<span class="term-cyan">~/jarvis-pilot</span> % npm run check\n\n> jarvis-pilot@1.0.0 check\n> prettier --check app scripts test package.json && node --test\n\nAll matched files use Prettier code style!\n<span class="term-green">ℹ tests 71\nℹ pass 71\nℹ fail 0</span>`
            : `<span class="term-cyan">~/jarvis-pilot</span> % ${typed}▌`;
          await desktopWin.webContents.executeJavaScript(
            `window.__desktop.setTermText(${JSON.stringify(out)})`,
          );
          await setDeckState(
            "final-done",
            'input.value="";refresh();status("Done")',
          );
        }
      }

      const deskUrl = (await desktopWin.webContents.capturePage()).toDataURL();
      const frameUrl = await compWin.webContents.executeJavaScript(
        `window.__compose(${JSON.stringify(deskUrl)}, ${JSON.stringify(hideDeck ? null : cachedDeckUrl)}, ${JSON.stringify(cachedHudUrl)}, ${JSON.stringify(cachedDeckBounds)}, ${JSON.stringify({ x: curX, y: curY })}, ${ripple})`,
      );
      const base64 = frameUrl.slice("data:image/png;base64,".length);
      fs.writeFileSync(
        path.join(framesDir, `frame-${String(f).padStart(4, "0")}.png`),
        Buffer.from(base64, "base64"),
      );
    }

    const encoderBin = path.join(os.tmpdir(), "jarvis-encode-mp4");
    execFileSync("swiftc", [
      path.resolve(__dirname, "encode-mp4.swift"),
      "-O",
      "-o",
      encoderBin,
    ]);
    execFileSync(encoderBin, [framesDir, outputPath, String(fps)], {
      stdio: "inherit",
    });

    fs.rmSync(framesDir, { recursive: true, force: true });
    fs.rmSync(userDir, { recursive: true, force: true });
    fs.rmSync(encoderBin, { force: true });
    console.log("Realistic demo video saved to:", outputPath);
    app.exit(0);
  })
  .catch((e) => {
    console.error(e);
    app.exit(1);
  });
