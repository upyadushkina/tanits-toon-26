/* Shared helpers for Tanits Toon stages */
(function (global) {
  const STORAGE_KEY = "tanits-toon-v3";
  function teamColors() {
    const t = theme();
    return [t.accent, t.blue, t.success, t.lavender, t.honey, t.gold];
  }
  const LOOKS = [
    { id: "girl", title: "girl" },
    { id: "man", title: "man" }
  ];
  const HATS = [
    { id: "party", title: "party" },
    { id: "santa", title: "santa" },
    { id: "top", title: "top hat" },
    { id: "crown", title: "crown" },
    { id: "mushroom", title: "mushroom" }
  ];

  function defaultState() {
    return {
      leadName: "",
      leadPhone: "",
      leadTelegram: "",
      leadEmail: "",
      leadLinks: "",
      look: "girl",
      hat: "party",
      characterId: 1,
      members: [],
      submittedAt: "",
      developmentStage: "concept",
      formatTags: ["interactive"],
      formatOther: "",
      roomConcept: "",
      ritualDescription: "",
      wishName: "",
      wishMood: "gentle",
      wishMoods: ["gentle"],
      wishMeaning: "",
      bigIdeaDone: false,
      processDone: false,
      emoji: "heart",
      palette: "pearl",
      wishSample: "sample-1",
      wishPrompt: "",
      extraNotes: "",
      wishImage: "",
      wishZoom: 1,
      stage1Done: false,
      stage2Done: false
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      const saved = JSON.parse(raw);
      const base = defaultState();
      Object.assign(base, saved);
      if (!Array.isArray(base.members)) base.members = [];
      if (!Array.isArray(base.formatTags)) base.formatTags = ["interactive"];
      if (!Array.isArray(base.wishMoods)) {
        base.wishMoods = base.wishMood ? [base.wishMood] : ["gentle"];
      }
      return base;
    } catch (e) {
      return defaultState();
    }
  }

  function saveState(state) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {}
    try { updateProgress(); } catch (e) {}
  }

  function clearState() {
    try {
      localStorage.removeItem(STORAGE_KEY);
      localStorage.removeItem(STORAGE_KEY + "-last-submit");
      localStorage.removeItem(STORAGE_KEY + "-pending-submits");
      sessionStorage.removeItem(STORAGE_KEY + "-music-started");
      sessionStorage.removeItem(STORAGE_KEY + "-music-t");
    } catch (e) {}
  }

  /**
   * Paste your Apps Script Web App URL here after deploying sheets-bridge.gs
   * Example: "https://script.google.com/macros/s/AKfycb.../exec"
   */
  const SHEETS_WEBAPP_URL = "https://script.google.com/macros/s/AKfycbwS8MhzdFmYacl6gAl99O_Zor9KbRWjdJ3CuCcj2iZxHHdGmgiWuN2I7pv_O-P_OyJDgg/exec";

  function pendingQueue() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY + "-pending-submits");
      const list = raw ? JSON.parse(raw) : [];
      return Array.isArray(list) ? list : [];
    } catch (e) {
      return [];
    }
  }

  function savePendingQueue(list) {
    try {
      localStorage.setItem(STORAGE_KEY + "-pending-submits", JSON.stringify(list || []));
    } catch (e) {}
  }

  function enqueueSubmit(payload) {
    const list = pendingQueue();
    list.push(payload);
    savePendingQueue(list);
    try {
      localStorage.setItem(STORAGE_KEY + "-last-submit", JSON.stringify(payload));
    } catch (e) {}
  }

  async function postToSheets(payload) {
    if (!SHEETS_WEBAPP_URL) {
      return { ok: false, error: "SHEETS_WEBAPP_URL is empty — deploy sheets-bridge.gs and paste the Web App URL into shared.js" };
    }

    // 1) Preferred: POST as text/plain (avoids CORS preflight)
    try {
      const res = await fetch(SHEETS_WEBAPP_URL, {
        method: "POST",
        mode: "cors",
        redirect: "follow",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(payload)
      });
      const data = await res.json().catch(() => ({ ok: res.ok }));
      if (res.ok && data.ok !== false) return { ok: true, data };
    } catch (e) {
      console.warn("Sheets POST failed, trying GET fallback", e);
    }

    // 2) Fallback: GET ?payload=... (handled by sheets-bridge.gs doGet)
    const url = SHEETS_WEBAPP_URL +
      (SHEETS_WEBAPP_URL.indexOf("?") >= 0 ? "&" : "?") +
      "payload=" + encodeURIComponent(JSON.stringify(payload));
    const res2 = await fetch(url, { method: "GET", mode: "cors", redirect: "follow" });
    const data2 = await res2.json().catch(() => ({ ok: res2.ok }));
    if (!res2.ok || data2.ok === false) {
      throw new Error((data2 && data2.error) || "Submit failed");
    }
    return { ok: true, data: data2 };
  }

  function samePayload(a, b) {
    try { return JSON.stringify(a) === JSON.stringify(b); } catch (e) { return false; }
  }

  /** Queue + send. Retries happen on page load and every minute. */
  async function submitApplicationPayload(payload) {
    enqueueSubmit(payload);
    try {
      await postToSheets(payload);
      const list = pendingQueue().filter((p) => !samePayload(p, payload));
      savePendingQueue(list);
      return { ok: true };
    } catch (e) {
      console.error("Sheets submit failed — will retry every minute / on reload", e);
      return { ok: false, error: String(e && e.message ? e.message : e) };
    }
  }

  async function flushPendingSubmits() {
    const list = pendingQueue();
    if (!list.length) return { sent: 0, left: 0 };
    if (!SHEETS_WEBAPP_URL) return { sent: 0, left: list.length, error: "no url" };
    const remaining = [];
    let sent = 0;
    for (const payload of list) {
      try {
        await postToSheets(payload);
        sent += 1;
      } catch (e) {
        remaining.push(payload);
        console.error("Pending submit still failing", e);
      }
    }
    savePendingQueue(remaining);
    return { sent, left: remaining.length };
  }

  function wireSheetsRetryLoop() {
    // Keep trying queued applications every minute while the tab is open
    setInterval(() => {
      flushPendingSubmits().then((r) => {
        if (r && r.sent) console.log("Flushed " + r.sent + " queued application(s) to Sheets");
      }).catch(() => {});
    }, 60000);
  }

  const CHAR_COUNT = 15;

  const WIZARD_SPEECH = [
    "Welcome, creators of wishes!\n\nYour team will receive a 5 × 5 metre space, enclosed in black fabric, with a table at its centre — a symbol of hospitality. There will be 20 teams and 20 such spaces, each hosting its own unique experience.",
    "We invite you to bring this space to life. Create a process, an experience or a ritual for your guests. It can last 5 minutes, 15 minutes or even an hour — the timing is yours to decide.",
    "At the end of your room experience, each guest receives a Wish — a small 3D object they can take home and wear as a necklace.",
    "To complete your application, you must imagine three things:\n\n• <strong>The Big Idea</strong> — what do you want to wish your guests and what is the overall idea behind your table and process?\n\n• <strong>The Process</strong> — what will your guests experience (ritual, performance, interaction, etc.)?\n\n• <strong>The Object</strong> — what will your 3D wish object look like?",
    "Your team will also receive a budget of 200,000 AMD to transform your space and bring your idea to life. The wish objects will be produced by hosq based on your design, separately from your budget.\n\nNow, let's begin!"
  ];
  const WIZARD_INSTRUCTIONS = WIZARD_SPEECH
    .join("\n\n—\n\n")
    .replace(/<\/?strong>/g, "");

  function escapeText(v) {
    return String(v == null ? "" : v).trim();
  }

  function toast(msg) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toast._t);
    toast._t = setTimeout(() => el.classList.remove("show"), 2200);
  }

  function openOverlay(id) {
    document.querySelectorAll(".overlay").forEach((o) => o.classList.remove("open"));
    const el = document.getElementById(id);
    if (el) el.classList.add("open");
  }

  function closeOverlays() {
    document.querySelectorAll(".overlay").forEach((o) => o.classList.remove("open"));
  }

  function showError(overlay, msg) {
    if (!overlay) return;
    const box = overlay.querySelector("[data-error]");
    if (!box) return;
    box.textContent = msg || "";
    box.classList.toggle("show", !!msg);
  }

  function setBanner(title) {
    const ban = document.getElementById("stage-banner");
    if (!ban) return;
    if (!title) {
      ban.classList.add("hidden");
      return;
    }
    const t = document.getElementById("banner-title");
    const s = document.getElementById("banner-sub");
    if (t) t.textContent = title;
    if (s) s.textContent = "";
    ban.classList.remove("hidden");
  }

  function setSceneHint(text) {
    let el = document.getElementById("scene-hint");
    if (!el) {
      el = document.createElement("div");
      el.id = "scene-hint";
      el.className = "scene-hint";
      document.body.appendChild(el);
    }
    const value = escapeText(text);
    if (!value) {
      el.textContent = "";
      el.classList.add("hidden");
      return;
    }
    el.textContent = value;
    el.classList.remove("hidden");
  }

  function updateHud() {
    // Bottom stage/hint pills removed from the game UI
  }

  function syncInputs(state) {
    document.querySelectorAll("[data-bind]").forEach((el) => {
      const key = el.getAttribute("data-bind");
      if (key in state) el.value = state[key] || "";
    });
  }

  function bindInputs(state, onChange) {
    document.querySelectorAll("[data-bind]").forEach((el) => {
      el.addEventListener("input", () => {
        state[el.getAttribute("data-bind")] = el.value;
        saveState(state);
        if (onChange) onChange(el.getAttribute("data-bind"));
      });
    });
  }

  function syncStateFromDom(state) {
    document.querySelectorAll("[data-bind]").forEach((el) => {
      const key = el.getAttribute("data-bind");
      if (key in state) state[key] = el.value;
    });
  }

  function buildChips(containerId, items, state, stateKey, onPick) {
    const root = document.getElementById(containerId);
    if (!root) return;
    root.innerHTML = "";
    items.forEach((item) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "chip-btn" + (state[stateKey] === item.id ? " active" : "");
      btn.textContent = item.title;
      if (item.color) btn.style.boxShadow = "inset 0 0 0 2px " + item.color;
      btn.addEventListener("click", () => {
        if (state[stateKey] === item.id) {
          state[stateKey] = "";
          btn.classList.remove("active");
        } else {
          state[stateKey] = item.id;
          root.querySelectorAll(".chip-btn").forEach((c) => c.classList.remove("active"));
          btn.classList.add("active");
        }
        saveState(state);
        if (onPick) onPick();
      });
      root.appendChild(btn);
    });
  }

  function buildChoices(containerId, items, state, stateKey) {
    const root = document.getElementById(containerId);
    if (!root) return;
    root.innerHTML = "";
    items.forEach((item) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "choice-card" + (state[stateKey] === item.id ? " active" : "");
      btn.innerHTML = "<strong>" + item.title + "</strong><span>" + item.detail + "</span>";
      btn.addEventListener("click", () => {
        if (state[stateKey] === item.id) {
          state[stateKey] = "";
          btn.classList.remove("active");
        } else {
          state[stateKey] = item.id;
          root.querySelectorAll(".choice-card").forEach((c) => c.classList.remove("active"));
          btn.classList.add("active");
        }
        saveState(state);
      });
      root.appendChild(btn);
    });
  }

  function renderTeamPreview(state, rootId, onChange) {
    const root = document.getElementById(rootId || "team-preview");
    if (!root) return;
    root.innerHTML = "";
    const lead = document.createElement("div");
    lead.className = "team-chip";
    lead.innerHTML =
      '<span class="team-dot" style="background:' + teamColors()[0] + '"></span>' +
      '<span class="team-chip-name">' + escapeText(state.leadName || "You") + "</span>";
    root.appendChild(lead);

    (state.members || []).forEach((m, i) => {
      const chip = document.createElement("div");
      chip.className = "team-chip";
      const name = document.createElement("span");
      name.className = "team-chip-name";
      name.textContent = escapeText(m.name);
      const dot = document.createElement("span");
      dot.className = "team-dot";
      dot.style.background = teamColors()[(i + 1) % teamColors().length];
      const del = document.createElement("button");
      del.type = "button";
      del.className = "team-chip-x";
      del.setAttribute("aria-label", "Remove " + escapeText(m.name));
      del.textContent = "×";
      del.addEventListener("click", () => {
        state.members.splice(i, 1);
        saveState(state);
        renderTeamPreview(state, rootId, onChange);
        if (onChange) onChange();
      });
      chip.appendChild(dot);
      chip.appendChild(name);
      chip.appendChild(del);
      root.appendChild(chip);
    });
    updateHud(null, null);
  }

  function isMobileViewport() {
    try {
      return window.matchMedia("(max-width: 900px)").matches;
    } catch (e) {
      return window.innerWidth <= 900;
    }
  }

  /** Phones + tablets: on-screen touch controls. Desktops keep keyboard/mouse only. */
  function isTouchUi() {
    try {
      return window.matchMedia(
        "(max-width: 900px), ((pointer: coarse) and (max-width: 1200px))"
      ).matches;
    } catch (e) {
      return window.innerWidth <= 900;
    }
  }

  function wireMobileNotice() {
    if (!isTouchUi()) return;
    if (sessionStorage.getItem(STORAGE_KEY + "-mobile-note") === "1") return;
    let bar = document.getElementById("mobile-notice");
    if (!bar) {
      bar = document.createElement("div");
      bar.id = "mobile-notice";
      bar.className = "mobile-notice";
      bar.setAttribute("role", "dialog");
      bar.setAttribute("aria-label", "Mobile notice");
      bar.innerHTML =
        "<p>For the best experience, apply on a laptop or desktop. On phone and tablet you can still play with the on-screen controls.</p>" +
        '<button type="button" class="pill-btn" id="mobile-notice-ok">Got it</button>';
      document.body.appendChild(bar);
      bar.querySelector("#mobile-notice-ok").addEventListener("click", () => {
        sessionStorage.setItem(STORAGE_KEY + "-mobile-note", "1");
        bar.classList.remove("show");
      });
    }
    requestAnimationFrame(() => bar.classList.add("show"));
  }

  function px(c, x, y, w, h, color, s) {
    c.fillStyle = color;
    c.fillRect(x * s, y * s, w * s, h * s);
  }

  function drawPixelCharacter(c, opts) {
    const s = opts.scale || 4;
    const ox = opts.ox || 0;
    const oy = opts.oy || 0;
    const skin = "#E8C4A8";
    const th = theme();
    const hair = opts.look === "man" ? th.bg : "#5C3D2E";
    const body = opts.color || th.accent;
    const bob = Math.sin(opts.phase || 0) * (opts.jumping ? 0 : 1);
    c.save();
    c.translate(ox, oy + bob);
    c.fillStyle = th.bg;
    c.globalAlpha = 0.25;
    c.beginPath();
    c.ellipse(15 * s, 38 * s, 10 * s, 3 * s, 0, 0, Math.PI * 2);
    c.fill();
    c.globalAlpha = 1;
    const leg = Math.sin((opts.phase || 0) * 2) * 2;
    px(c, 11, 28 + leg, 4, 8, body, s);
    px(c, 17, 28 - leg, 4, 8, body, s);
    px(c, 10, 35 + leg, 5, 2, th.bg, s);
    px(c, 17, 35 - leg, 5, 2, th.bg, s);
    px(c, 10, 18, 12, 12, body, s);
    px(c, 7, 19, 3, 9, body, s);
    px(c, 22, 19, 3, 9, body, s);
    px(c, 11, 8, 10, 10, skin, s);
    if (opts.look === "girl") {
      px(c, 10, 7, 12, 4, hair, s);
      px(c, 9, 10, 2, 8, hair, s);
      px(c, 21, 10, 2, 8, hair, s);
    } else {
      px(c, 11, 7, 10, 3, hair, s);
    }
    px(c, 13, 12, 2, 2, th.bg, s);
    px(c, 18, 12, 2, 2, th.bg, s);
    px(c, 12, 15, 2, 1, th.accent, s);
    px(c, 18, 15, 2, 1, th.accent, s);
    px(c, 14, 16, 4, 1, th.muted, s);
    const hat = opts.hat || "party";
    if (hat === "party") {
      px(c, 14, 1, 4, 6, th.success, s);
      px(c, 13, 6, 6, 2, th.accent, s);
      px(c, 15, 0, 2, 2, th.honey, s);
    } else if (hat === "santa") {
      px(c, 10, 4, 12, 4, th.text, s);
      px(c, 12, 0, 10, 5, th.accent, s);
      px(c, 20, -1, 3, 3, th.text, s);
    } else if (hat === "top") {
      px(c, 12, -2, 8, 8, th.bg, s);
      px(c, 10, 5, 12, 2, th.bg, s);
      px(c, 12, 3, 8, 1, th.accent, s);
    } else if (hat === "crown") {
      px(c, 11, 3, 10, 4, th.gold, s);
      px(c, 11, 1, 2, 3, th.gold, s);
      px(c, 15, 0, 2, 4, th.gold, s);
      px(c, 19, 1, 2, 3, th.gold, s);
    } else if (hat === "mushroom") {
      px(c, 10, 1, 12, 6, th.accent, s);
      px(c, 13, 2, 2, 2, th.text, s);
      px(c, 18, 3, 2, 2, th.text, s);
      px(c, 13, 6, 6, 2, th.text, s);
    }
    c.restore();
  }

  const STAGE_PAGES = ["stage-1-road.html", "stage-2-room.html", "stage-3-forge.html"];

  function currentStageFile() {
    try {
      const path = decodeURIComponent(window.location.pathname || window.location.href || "");
      const parts = path.split("/").filter(Boolean);
      let file = parts[parts.length - 1] || "";
      file = file.split("?")[0].split("#")[0];
      if (!file || file === "index.html") return "index.html";
      // Workers / Cloudflare often serve /stage-3-forge without .html
      if (!/\.html?$/i.test(file)) {
        if (/^stage-[123]/i.test(file)) return file + ".html";
        return "index.html";
      }
      return file;
    } catch (e) {
      return "";
    }
  }

  /** Keep links working for both local *.html and extensionless hosted routes */
  function stageHref(htmlFile) {
    const path = window.location.pathname || "";
    const last = (path.split("/").filter(Boolean).pop() || "");
    if (/\.html?$/i.test(last)) return htmlFile;
    return String(htmlFile || "").replace(/\.html?$/i, "");
  }

  const touchKeys = {
    ArrowLeft: false,
    ArrowRight: false,
    ArrowUp: false,
    ArrowDown: false,
    " ": false
  };

  // Prefer the original filename; keep hyphenated copy as fallback
  const INTRO_MUSIC_SRC = "assets/Beginning Music.mp3";
  const INTRO_MUSIC_FALLBACK = "assets/Beginning-Music.mp3";
  const MUSIC_SRC = "assets/BG-music.mp3";
  const MUSIC_MUTE_KEY = STORAGE_KEY + "-music-mute";
  const MUSIC_TIME_KEY = STORAGE_KEY + "-music-t";
  const MUSIC_STARTED_KEY = STORAGE_KEY + "-music-started";

  function makeLoopAudio(id, src) {
    let audio = document.getElementById(id);
    if (!audio) {
      audio = document.createElement("audio");
      audio.id = id;
      audio.loop = true;
      audio.preload = "auto";
      audio.playsInline = true;
      audio.setAttribute("playsinline", "");
      audio.setAttribute("webkit-playsinline", "");
      audio.volume = 0.45;
      document.body.appendChild(audio);
    }
    if (audio.getAttribute("data-src") !== src) {
      audio.setAttribute("data-src", src);
      audio.src = src;
      try { audio.load(); } catch (e) {}
    }
    return audio;
  }

  function getIntroAudio() {
    const audio = makeLoopAudio("intro-music", INTRO_MUSIC_SRC);
    if (!audio.dataset.fallbackBound) {
      audio.dataset.fallbackBound = "1";
      audio.addEventListener("error", () => {
        if (audio.getAttribute("data-src") !== INTRO_MUSIC_FALLBACK) {
          audio.setAttribute("data-src", INTRO_MUSIC_FALLBACK);
          audio.src = INTRO_MUSIC_FALLBACK;
          try { audio.load(); } catch (e) {}
        }
      });
    }
    return audio;
  }

  function getBgAudio() {
    return makeLoopAudio("bg-music", MUSIC_SRC);
  }

  function musicStarted() {
    try { return sessionStorage.getItem(MUSIC_STARTED_KEY) === "1"; } catch (e) { return false; }
  }

  /** Default ON — only muted when explicitly stored as "1" */
  function musicMuted() {
    try {
      return localStorage.getItem(MUSIC_MUTE_KEY) === "1";
    } catch (e) {
      return false;
    }
  }

  function tryPlayAudio(audio) {
    if (!audio) return Promise.resolve(false);
    if (musicMuted()) {
      audio.muted = true;
      audio.pause();
      return Promise.resolve(false);
    }
    audio.muted = false;
    const p = audio.play();
    if (p && typeof p.then === "function") {
      return p.then(() => true).catch(() => false);
    }
    return Promise.resolve(true);
  }

  /** Call from real user gestures so browsers allow audio */
  function unlockAudioFromGesture() {
    const intro = getIntroAudio();
    const bg = getBgAudio();
    if (musicMuted()) {
      intro.muted = true;
      bg.muted = true;
      return;
    }
    if (musicStarted()) {
      intro.pause();
      tryPlayAudio(bg);
    } else {
      bg.pause();
      tryPlayAudio(intro);
    }
  }

  function tryPlayIntroMusic() {
    if (musicStarted()) return;
    const intro = getIntroAudio();
    const bg = getBgAudio();
    bg.pause();
    tryPlayAudio(intro);
  }

  function tryPlayBgMusic() {
    const intro = getIntroAudio();
    const bg = getBgAudio();
    intro.pause();
    try {
      const t = parseFloat(sessionStorage.getItem(MUSIC_TIME_KEY) || "0");
      if (!isNaN(t) && t > 0) {
        const seek = () => {
          try { bg.currentTime = t; } catch (e) {}
        };
        if (bg.readyState >= 1) seek();
        else bg.addEventListener("loadedmetadata", seek, { once: true });
      }
    } catch (e) {}
    tryPlayAudio(bg);
  }

  /** Main loop music — called on LET'S GO */
  function startBgMusic() {
    try { sessionStorage.setItem(MUSIC_STARTED_KEY, "1"); } catch (e) {}
    unlockAudioFromGesture();
    tryPlayBgMusic();
  }

  /** Beginning Music — welcome / character select, until LET'S GO */
  function startIntroMusic() {
    if (musicStarted()) return;
    unlockAudioFromGesture();
    tryPlayIntroMusic();
  }

  function wireBgMusic() {
    const intro = getIntroAudio();
    const audio = getBgAudio();
    // Ensure default is unmuted
    if (localStorage.getItem(MUSIC_MUTE_KEY) == null) {
      try { localStorage.setItem(MUSIC_MUTE_KEY, "0"); } catch (e) {}
    }
    const muted = musicMuted();
    intro.muted = muted;
    audio.muted = muted;

    function saveTime() {
      try {
        if (musicStarted() && !audio.paused) {
          sessionStorage.setItem(MUSIC_TIME_KEY, String(audio.currentTime || 0));
        }
      } catch (e) {}
    }
    window.addEventListener("pagehide", saveTime);
    window.addEventListener("beforeunload", saveTime);
    setInterval(saveTime, 2500);

    // Unlock / resume on any real UI click (autoplay policies)
    document.addEventListener("pointerdown", (e) => {
      const t = e.target;
      if (!t || !t.closest) return;
      if (t.closest("button, .pill-btn, .top-btn, a, .touch-btn")) unlockAudioFromGesture();
    }, { passive: true });

    if (musicStarted()) {
      tryPlayBgMusic();
    } else {
      tryPlayIntroMusic();
      const unlock = () => unlockAudioFromGesture();
      ["pointerdown", "keydown", "touchstart", "click"].forEach((ev) => {
        window.addEventListener(ev, unlock, { once: true, passive: true });
      });
    }

    const right = document.querySelector(".top-right-controls");
    if (right && !document.getElementById("music-btn")) {
      const btn = document.createElement("button");
      btn.id = "music-btn";
      btn.type = "button";
      btn.className = "top-btn top-btn-icon";
      function paintMusic(off) {
        btn.classList.toggle("is-muted", !!off);
        btn.innerHTML = off
          ? '<span class="icon-glyph icon-music-off" aria-hidden="true">♪</span>'
          : '<span class="icon-glyph icon-music-on" aria-hidden="true">♪</span>';
        btn.setAttribute("aria-label", off ? "Unmute music" : "Mute music");
        btn.setAttribute("title", off ? "Music off" : "Music on");
        btn.setAttribute("aria-pressed", off ? "false" : "true");
      }
      paintMusic(muted);
      btn.addEventListener("click", () => {
        const nowMuted = !musicMuted();
        localStorage.setItem(MUSIC_MUTE_KEY, nowMuted ? "1" : "0");
        intro.muted = nowMuted;
        audio.muted = nowMuted;
        paintMusic(nowMuted);
        if (nowMuted) {
          intro.pause();
          audio.pause();
        } else if (musicStarted()) {
          tryPlayBgMusic();
        } else {
          tryPlayIntroMusic();
        }
      });
      const full = document.getElementById("fullscreen-btn");
      if (full) right.insertBefore(btn, full);
      else right.appendChild(btn);
    }
  }

  function hasOpen(id) {
    const el = document.getElementById(id);
    return !!(el && el.classList.contains("open"));
  }

  function progressStepFromState(state, file) {
    const st = state || loadState();
    const page = file || currentStageFile();
    // Welcome / cold start stays empty
    if (hasOpen("overlay-start") || page === "index.html" || !page) return 0;
    if (st.submittedAt || hasOpen("overlay-end")) return 8;
    if (page === "stage-3-forge.html") {
      if (st.wishSample || hasOpen("form-draft") || hasOpen("overlay-extra")) return 7;
      return 6;
    }
    if (page === "stage-2-room.html") {
      if (st.processDone) return 5;
      if (st.bigIdeaDone) return 4;
      return 3;
    }
    // Stage 1 after PLAY
    if (st.stage1Done) return 3;
    if (hasOpen("overlay-team") || (st.members || []).length) return 2;
    if (hasOpen("overlay-character") || escapeText(st.leadName)) return 1;
    return 0;
  }

  function updateProgress(stepOverride) {
    let bar = document.getElementById("progress-bar");
    if (!bar) {
      bar = document.createElement("div");
      bar.id = "progress-bar";
      bar.className = "progress-bar";
      bar.setAttribute("role", "progressbar");
      bar.setAttribute("aria-label", "Game progress");
      bar.innerHTML =
        '<div class="progress-track"><div class="progress-fill" id="progress-fill"></div></div>' +
        '<span class="progress-end" aria-hidden="true">🎉</span>';
      document.body.appendChild(bar);
    }
    const TOTAL = 8;
    const step = Math.max(0, Math.min(TOTAL, stepOverride == null ? progressStepFromState() : stepOverride));
    const pct = Math.round((step / TOTAL) * 100);
    const fill = document.getElementById("progress-fill");
    if (fill) {
      fill.style.width = pct + "%";
      fill.style.background = "#D05E48";
    }
    bar.setAttribute("aria-valuenow", String(pct));
    bar.classList.toggle("done", step >= TOTAL);
  }

  function wireProgress() {
    updateProgress();
    // Keep the bar current as overlays open/close
    const obs = new MutationObserver(() => updateProgress());
    obs.observe(document.body, { attributes: true, subtree: true, attributeFilter: ["class"] });
  }

  function enforceStageOrder() {
    const file = currentStageFile();
    const idx = STAGE_PAGES.indexOf(file);
    if (idx < 0) return;
    const st = loadState();
    // Only block skipping ahead — going back to earlier stages is allowed
    if (idx >= 1 && !st.stage1Done) {
      window.location.replace(stageHref("stage-1-road.html"));
      return;
    }
    if (idx >= 2 && !st.stage2Done) {
      window.location.replace(stageHref("stage-2-room.html"));
    }
  }

  const ORDINARY_FORM_URL = "https://form.typeform.com/to/v79azWpn";

  const REVIEW_FIELDS = [
    { key: "leadName", label: "Name", type: "text" },
    { key: "leadPhone", label: "Phone number", type: "text" },
    { key: "leadTelegram", label: "Telegram", type: "text" },
    { key: "leadEmail", label: "Email", type: "text" },
    { key: "leadLinks", label: "Portfolio / Instagram", type: "text" },
    { key: "wishName", label: "Wish title", type: "text" },
    { key: "wishMeaning", label: "Wish meaning / Big Idea", type: "textarea" },
    { key: "developmentStage", label: "Development stage", type: "text" },
    { key: "roomConcept", label: "What will happen?", type: "textarea" },
    { key: "wishPrompt", label: "Custom object description", type: "textarea" },
    { key: "extraNotes", label: "Anything else (optional)", type: "textarea" }
  ];

  let reviewDraftMembers = [];

  function ensureGlobalReviewOverlay() {
    if (document.getElementById("overlay-global-review")) return;
    const overlay = document.createElement("div");
    overlay.className = "overlay";
    overlay.id = "overlay-global-review";
    overlay.innerHTML =
      '<div class="panel review-edit-panel">' +
        '<button class="panel-close" type="button" id="global-review-close" aria-label="Close">×</button>' +
        '<div class="eyebrow">Application</div>' +
        '<h2>Review my application</h2>' +
        '<p class="copy">Edit any answers below, then save. Keep at least one teammate (besides you).</p>' +
        '<div id="global-review-fields" class="review-edit-fields"></div>' +
        '<div class="error" id="global-review-error" data-error></div>' +
        '<div class="actions" style="justify-content:flex-end;gap:8px;margin-top:12px;flex-wrap:wrap">' +
          '<button class="pill-btn" type="button" id="global-review-cancel">Close</button>' +
          '<button class="pill-btn primary" type="button" id="global-review-save">Save changes</button>' +
        "</div>" +
      "</div>";
    document.body.appendChild(overlay);
  }

  function renderReviewTeamEditor(root) {
    let wrap = document.getElementById("review-team-edit");
    if (!wrap) {
      wrap = document.createElement("div");
      wrap.id = "review-team-edit";
      wrap.className = "field";
      root.appendChild(wrap);
    }
    wrap.innerHTML = "";
    const lab = document.createElement("label");
    lab.textContent = "Teammates";
    wrap.appendChild(lab);
    const note = document.createElement("p");
    note.className = "copy";
    note.textContent = "Add or remove teammates. At least one teammate is required (besides you).";
    wrap.appendChild(note);

    const list = document.createElement("div");
    list.className = "team-chips";
    list.id = "review-team-chips";
    const state = loadState();
    const lead = document.createElement("div");
    lead.className = "team-chip";
    lead.innerHTML =
      '<span class="team-dot" style="background:' + teamColors()[0] + '"></span>' +
      '<span class="team-chip-name">' + escapeText(state.leadName || "You") + " (you)</span>";
    list.appendChild(lead);

    reviewDraftMembers.forEach((m, i) => {
      const chip = document.createElement("div");
      chip.className = "team-chip";
      const dot = document.createElement("span");
      dot.className = "team-dot";
      dot.style.background = teamColors()[(i + 1) % teamColors().length];
      const name = document.createElement("span");
      name.className = "team-chip-name";
      name.textContent = escapeText(m.name) + (m.telegram ? " · " + escapeText(m.telegram) : "");
      const del = document.createElement("button");
      del.type = "button";
      del.className = "team-chip-x";
      del.setAttribute("aria-label", "Remove " + escapeText(m.name));
      del.textContent = "×";
      del.addEventListener("click", () => {
        if (reviewDraftMembers.length <= 1) {
          showError(document.getElementById("overlay-global-review"), "Keep at least one teammate.");
          return;
        }
        showError(document.getElementById("overlay-global-review"), "");
        reviewDraftMembers.splice(i, 1);
        renderReviewTeamEditor(root);
      });
      chip.appendChild(dot);
      chip.appendChild(name);
      chip.appendChild(del);
      list.appendChild(chip);
    });
    wrap.appendChild(list);

    const addGrid = document.createElement("div");
    addGrid.className = "field-grid one";
    addGrid.style.marginTop = "10px";
    addGrid.innerHTML =
      '<div class="field"><label for="review-member-name">Teammate name</label>' +
      '<input id="review-member-name" type="text" placeholder="Name"></div>' +
      '<div class="field"><label for="review-member-telegram">Telegram</label>' +
      '<input id="review-member-telegram" type="text" placeholder="@handle"></div>';
    wrap.appendChild(addGrid);
    const addBtn = document.createElement("button");
    addBtn.type = "button";
    addBtn.className = "pill-btn primary";
    addBtn.id = "review-add-member-btn";
    addBtn.textContent = "add member";
    addBtn.style.marginTop = "8px";
    addBtn.addEventListener("click", () => {
      const nameEl = document.getElementById("review-member-name");
      const tgEl = document.getElementById("review-member-telegram");
      const name = escapeText(nameEl && nameEl.value);
      const telegram = escapeText(tgEl && tgEl.value);
      if (!name) {
        showError(document.getElementById("overlay-global-review"), "Enter a teammate name.");
        return;
      }
      showError(document.getElementById("overlay-global-review"), "");
      reviewDraftMembers.push({ name, telegram });
      renderReviewTeamEditor(root);
    });
    wrap.appendChild(addBtn);
  }

  function openGlobalReview() {
    ensureGlobalReviewOverlay();
    const state = loadState();
    reviewDraftMembers = (state.members || []).map((m) => ({
      name: m.name || "",
      telegram: m.telegram || ""
    }));
    const root = document.getElementById("global-review-fields");
    root.innerHTML = "";
    showError(document.getElementById("overlay-global-review"), "");
    REVIEW_FIELDS.forEach((f) => {
      const wrap = document.createElement("div");
      wrap.className = "field";
      const lab = document.createElement("label");
      lab.textContent = f.label;
      lab.setAttribute("for", "review-" + f.key);
      let input;
      if (f.type === "textarea") {
        input = document.createElement("textarea");
        input.rows = 4;
      } else {
        input = document.createElement("input");
        input.type = "text";
      }
      input.id = "review-" + f.key;
      input.dataset.reviewBind = f.key;
      input.value = state[f.key] == null ? "" : String(state[f.key]);
      wrap.appendChild(lab);
      wrap.appendChild(input);
      root.appendChild(wrap);
    });
    renderReviewTeamEditor(root);
    document.getElementById("overlay-global-review").classList.add("open");
  }

  function closeGlobalReview() {
    const el = document.getElementById("overlay-global-review");
    if (el) el.classList.remove("open");
  }

  function saveGlobalReview() {
    const overlay = document.getElementById("overlay-global-review");
    const state = loadState();
    document.querySelectorAll("#global-review-fields [data-review-bind]").forEach((el) => {
      const key = el.getAttribute("data-review-bind");
      state[key] = el.value;
    });
    const requiredKeys = [
      ["leadName", "Enter your name."],
      ["leadPhone", "Enter your phone number."],
      ["leadTelegram", "Enter your Telegram."],
      ["leadEmail", "Enter your email."],
      ["leadLinks", "Add Portfolio / Instagram link."],
      ["wishName", "Enter a wish title."],
      ["wishMeaning", "Describe the idea behind your wish."],
      ["developmentStage", "Choose how developed your idea is."],
      ["roomConcept", "Describe what will happen."]
    ];
    for (let i = 0; i < requiredKeys.length; i++) {
      const key = requiredKeys[i][0];
      const msg = requiredKeys[i][1];
      if (!escapeText(state[key])) {
        showError(overlay, msg);
        return;
      }
    }
    if (!reviewDraftMembers.length) {
      showError(overlay, "Add at least one teammate (besides you).");
      return;
    }
    state.members = reviewDraftMembers.map((m) => ({
      name: escapeText(m.name),
      telegram: escapeText(m.telegram)
    }));
    showError(overlay, "");
    saveState(state);
    syncInputs(state);
    updateProgress();
    closeGlobalReview();
    toast("Application updated");
  }

  function wireGlobalReview() {
    ensureGlobalReviewOverlay();
    const right = document.querySelector(".top-right-controls");
    if (right && !document.getElementById("review-app-btn")) {
      const btn = document.createElement("button");
      btn.id = "review-app-btn";
      btn.type = "button";
      btn.className = "top-btn";
      btn.textContent = isMobileViewport() ? "review" : "review application";
      btn.addEventListener("click", openGlobalReview);
      const full = document.getElementById("fullscreen-btn");
      if (full) right.insertBefore(btn, full);
      else right.appendChild(btn);
    }

    const closeBtn = document.getElementById("global-review-close");
    const cancelBtn = document.getElementById("global-review-cancel");
    const saveBtn = document.getElementById("global-review-save");
    const overlay = document.getElementById("overlay-global-review");
    if (closeBtn && !closeBtn.dataset.wired) {
      closeBtn.dataset.wired = "1";
      closeBtn.addEventListener("click", closeGlobalReview);
      cancelBtn.addEventListener("click", closeGlobalReview);
      saveBtn.addEventListener("click", saveGlobalReview);
      overlay.addEventListener("click", (e) => {
        if (e.target.id === "overlay-global-review") closeGlobalReview();
      });
    }
  }

  function wireTouchControls() {
    // Desktop: keyboard (arrows + Space) only — no on-screen pad
    if (!isTouchUi()) {
      document.body.classList.remove("touch-ui", "touch-play");
      return;
    }
    // Only stages with a playable canvas need on-screen controls
    if (!document.getElementById("game-canvas")) return;
    if (document.getElementById("touch-controls")) return;
    document.body.classList.add("touch-ui", "touch-play");
    const wrap = document.createElement("div");
    wrap.id = "touch-controls";
    wrap.className = "touch-controls";
    wrap.setAttribute("aria-label", "Touch controls");
    wrap.innerHTML =
      '<div class="touch-dpad" aria-label="Move">' +
        '<button type="button" class="touch-btn" data-key="ArrowLeft" aria-label="Left">←</button>' +
        '<div class="touch-ud">' +
          '<button type="button" class="touch-btn" data-key="ArrowUp" aria-label="Up">↑</button>' +
          '<button type="button" class="touch-btn" data-key="ArrowDown" aria-label="Down">↓</button>' +
        "</div>" +
        '<button type="button" class="touch-btn" data-key="ArrowRight" aria-label="Right">→</button>' +
      "</div>" +
      '<button type="button" class="touch-btn touch-jump" data-key=" " aria-label="Jump">Jump</button>';
    document.body.appendChild(wrap);

    function setKey(key, on) {
      touchKeys[key] = !!on;
    }

    wrap.querySelectorAll("[data-key]").forEach((btn) => {
      const key = btn.getAttribute("data-key");
      const down = (e) => {
        e.preventDefault();
        e.stopPropagation();
        setKey(key, true);
        btn.classList.add("active");
        try { btn.setPointerCapture(e.pointerId); } catch (err) {}
      };
      const up = (e) => {
        e.preventDefault();
        setKey(key, false);
        btn.classList.remove("active");
      };
      btn.addEventListener("pointerdown", down);
      btn.addEventListener("pointerup", up);
      btn.addEventListener("pointercancel", up);
      btn.addEventListener("lostpointercapture", up);
    });

    // Tap empty game canvas to jump (mobile/tablet only)
    document.addEventListener("pointerdown", (e) => {
      if (!isTouchUi()) return;
      if (isTyping(e.target)) return;
      if (e.target.closest(".touch-controls, .top-btn, .pill-btn, .panel, .overlay, .team-ready-center, .mobile-notice, button, a, input, textarea")) return;
      const canvas = document.getElementById("game-canvas");
      if (!canvas) return;
      if (e.target === canvas || canvas.contains(e.target)) {
        touchKeys[" "] = true;
        setTimeout(() => { touchKeys[" "] = false; }, 120);
      }
    }, { passive: true });
  }

  function wireChrome() {
    enforceStageOrder();
    wireMobileNotice();
    wireBgMusic();
    wireProgress();
    wireGlobalReview();
    wireTouchControls();
    // Retry any queued applications whenever a stage loads / reloads
    flushPendingSubmits().then((r) => {
      if (r && r.sent) console.log("Flushed " + r.sent + " queued application(s) to Sheets");
    }).catch(() => {});
    wireSheetsRetryLoop();

    const restart = document.getElementById("restart-btn");
    if (restart) {
      restart.addEventListener("click", () => {
        clearState();
        try { sessionStorage.removeItem(MUSIC_STARTED_KEY); } catch (e) {}
        window.location.href = stageHref("stage-1-road.html");
      });
      if (!document.getElementById("ordinary-form-btn")) {
        const formLink = document.createElement("a");
        formLink.id = "ordinary-form-btn";
        formLink.className = "top-btn";
        formLink.href = ORDINARY_FORM_URL;
        formLink.target = "_blank";
        formLink.rel = "noopener noreferrer";
        formLink.textContent = "ordinary form";
        restart.insertAdjacentElement("afterend", formLink);
      }
    }
    const back = document.getElementById("back-btn");
    if (back) {
      const file = currentStageFile();
      const idx = STAGE_PAGES.indexOf(file);
      // Always go only one stage back — never clears save data
      if (idx <= 0) {
        back.hidden = true;
      } else {
        back.hidden = false;
        back.addEventListener("click", (e) => {
          e.preventDefault();
          window.location.href = stageHref(STAGE_PAGES[idx - 1]);
        });
      }
    }
    const logo = document.querySelector(".header-logo");
    if (logo) {
      logo.addEventListener("error", () => {
        logo.replaceWith(
          Object.assign(document.createElement("div"), {
            className: "top-btn",
            textContent: "hosq",
            style: "pointer-events:none"
          })
        );
      });
    }
    const openedAsFullscreen = new URLSearchParams(window.location.search).has("fullscreen");
    const fullscreenBtn = document.getElementById("fullscreen-btn");
    if (!fullscreenBtn) return;
    fullscreenBtn.classList.add("top-btn-icon");
    function isFullscreen() {
      return !!(document.fullscreenElement || document.webkitFullscreenElement);
    }
    function updateFullscreenButtonText() {
      const on = isFullscreen() || openedAsFullscreen;
      fullscreenBtn.classList.toggle("is-exit", on);
      fullscreenBtn.textContent = "⛶";
      fullscreenBtn.setAttribute("aria-label", on ? "Exit full screen" : "Enter full screen");
      fullscreenBtn.setAttribute("title", on ? "Exit full screen" : "Full screen");
    }
    function toggleFullscreen() {
      if (openedAsFullscreen) {
        window.close();
        return;
      }
      if (isFullscreen()) {
        if (document.exitFullscreen) document.exitFullscreen();
        return;
      }
      const docElm = document.documentElement;
      if (docElm.requestFullscreen) {
        docElm
          .requestFullscreen()
          .then(updateFullscreenButtonText)
          .catch(() => {
            const url = new URL(window.location.href);
            url.searchParams.set("fullscreen", "1");
            window.open(url.toString(), "_blank");
          });
      }
    }
    updateFullscreenButtonText();
    fullscreenBtn.addEventListener("click", toggleFullscreen);
    document.addEventListener("fullscreenchange", updateFullscreenButtonText);
  }

  function isTyping(el) {
    if (!el) return false;
    const tag = (el.tagName || "").toLowerCase();
    return tag === "input" || tag === "textarea" || tag === "select" || el.isContentEditable;
  }

  /** Reads live tokens from design.css — change --page-bg / --page-text / --accent there */
  function theme() {
    const s = getComputedStyle(document.documentElement);
    const read = (name, fallback) => (s.getPropertyValue(name) || "").trim() || fallback;
    return {
      bg: read("--page-bg", "#18152F"),
      text: read("--page-text", "#F3F7EA"),
      accent: read("--accent", "#D05E48"),
      field: read("--field-bg", "#9C98BC"),
      muted: read("--field-bg", "#9C98BC"),
      success: read("--success", "#37A279"),
      blue: read("--blue", "#A7C1DA"),
      lavender: read("--lavender", "#9C98BC"),
      honey: read("--honey", "#E5BFCE"),
      gold: read("--gold", "#DCCD70"),
      ink: read("--page-bg", "#18152F")
    };
  }

  const api = {
    STORAGE_KEY,
    SHEETS_WEBAPP_URL,
    LOOKS,
    HATS,
    defaultState,
    loadState,
    saveState,
    clearState,
    CHAR_COUNT,
    WIZARD_SPEECH,
    WIZARD_INSTRUCTIONS,
    wireMobileNotice,
    isMobileViewport,
    isTouchUi,
    escapeText,
    toast,
    openOverlay,
    closeOverlays,
    showError,
    setBanner,
    setSceneHint,
    startBgMusic,
    startIntroMusic,
    updateHud,
    syncInputs,
    bindInputs,
    syncStateFromDom,
    buildChips,
    buildChoices,
    renderTeamPreview,
    drawPixelCharacter,
    wireChrome,
    openGlobalReview,
    closeGlobalReview,
    updateProgress,
    isTyping,
    theme,
    teamColors,
    submitApplicationPayload,
    flushPendingSubmits,
    enqueueSubmit,
    currentStageFile,
    stageHref,
    touchKeys,
    STAGE_PAGES
  };
  Object.defineProperty(api, "TEAM_COLORS", {
    enumerable: true,
    get() { return teamColors(); }
  });
  global.TanitsShared = api;
})(window);
