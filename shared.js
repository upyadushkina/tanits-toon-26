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
      leadTelegram: "",
      leadEmail: "",
      leadLinks: "",
      look: "girl",
      hat: "party",
      characterId: 1,
      members: [],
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
  }

  function clearState() {
    try {
      localStorage.removeItem(STORAGE_KEY);
      localStorage.removeItem(STORAGE_KEY + "-last-submit");
    } catch (e) {}
  }

  const WIZARD_SPEECH = [
    "Welcome, creators of wishes!\n\nYour team will receive a 5 × 5 metre space, enclosed in black fabric, with a table at its centre — a symbol of hospitality. There will be 20 teams and 20 such spaces, each hosting its own unique experience.",
    "Your mission is to bring this space to life. Create a process, an experience or a ritual for your guests. It can last 5 minutes, 15 minutes or even an hour — the timing is yours to decide.",
    "At the end of your room experience, each guest receives a Wish — a small 3D object they can take home and wear as a necklace.",
    "To complete your application, you must imagine three things:\n\n• The Big Idea — what do you want to wish your guests and what is the overall idea behind your table and process?\n• The Process — what will your guests experience (ritual, performance, interaction, etc.)?\n• The Object — what will your 3D wish object look like?",
    "Your team will also receive a budget of 200,000 AMD to transform your space and bring your idea to life. The wish objects will be produced by hosq based on your design, separately from your budget.\n\nNow, let's begin!"
  ];
  const WIZARD_INSTRUCTIONS = WIZARD_SPEECH.join("\n\n—\n\n");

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

  function setBanner(title, sub) {
    const ban = document.getElementById("stage-banner");
    if (!ban) return;
    if (!title) {
      ban.classList.add("hidden");
      return;
    }
    const t = document.getElementById("banner-title");
    const s = document.getElementById("banner-sub");
    if (t) t.textContent = title;
    if (s) s.textContent = sub || "";
    ban.classList.remove("hidden");
  }

  function updateHud(stage, hint) {
    const st = document.getElementById("hud-stage");
    const hi = document.getElementById("hud-hint");
    const tm = document.getElementById("hud-team");
    if (stage && st) st.textContent = "stage: " + stage;
    if (hint && hi) hi.textContent = hint;
    if (tm) {
      const state = loadState();
      tm.textContent = "team: " + Math.max(1, 1 + (state.members || []).length);
    }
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
        state[stateKey] = item.id;
        saveState(state);
        root.querySelectorAll(".chip-btn").forEach((c) => c.classList.remove("active"));
        btn.classList.add("active");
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
        state[stateKey] = item.id;
        saveState(state);
        root.querySelectorAll(".choice-card").forEach((c) => c.classList.remove("active"));
        btn.classList.add("active");
      });
      root.appendChild(btn);
    });
  }

  function renderTeamPreview(state, rootId) {
    const root = document.getElementById(rootId || "team-preview");
    if (!root) return;
    root.innerHTML = "";
    const all = [{ name: state.leadName || "You" }].concat(state.members || []);
    all.forEach((m, i) => {
      const chip = document.createElement("div");
      chip.className = "team-chip";
      chip.innerHTML =
        '<span class="team-dot" style="background:' +
        teamColors()[i % teamColors().length] +
        '"></span>' +
        escapeText(m.name);
      root.appendChild(chip);
    });
    updateHud(null, null);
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
    const parts = (window.location.pathname || "").split("/");
    return parts[parts.length - 1] || "";
  }

  function wireChrome() {
    const restart = document.getElementById("restart-btn");
    if (restart) {
      restart.addEventListener("click", () => {
        clearState();
        window.location.href = "stage-1-road.html";
      });
    }
    const back = document.getElementById("back-btn");
    if (back) {
      const file = currentStageFile();
      const idx = STAGE_PAGES.indexOf(file);
      if (idx <= 0) {
        back.hidden = true;
      } else {
        back.hidden = false;
        back.addEventListener("click", () => {
          window.location.href = STAGE_PAGES[idx - 1];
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
    function isFullscreen() {
      return !!(document.fullscreenElement || document.webkitFullscreenElement);
    }
    function updateFullscreenButtonText() {
      fullscreenBtn.textContent = isFullscreen() ? "exit full screen" : "full screen";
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
    if (openedAsFullscreen) fullscreenBtn.textContent = "exit full screen";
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
    LOOKS,
    HATS,
    defaultState,
    loadState,
    saveState,
    clearState,
    WIZARD_SPEECH,
    WIZARD_INSTRUCTIONS,
    escapeText,
    toast,
    openOverlay,
    closeOverlays,
    showError,
    setBanner,
    updateHud,
    syncInputs,
    bindInputs,
    syncStateFromDom,
    buildChips,
    buildChoices,
    renderTeamPreview,
    drawPixelCharacter,
    wireChrome,
    isTyping,
    theme,
    teamColors
  };
  Object.defineProperty(api, "TEAM_COLORS", {
    enumerable: true,
    get() { return teamColors(); }
  });
  global.TanitsShared = api;
})(window);
