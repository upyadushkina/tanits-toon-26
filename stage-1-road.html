<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <title>Stage 1 · Road to Jrvezh · Tanits Toon 2026</title>
  <link rel="stylesheet" href="design.css?v=24">
  <style>
    .char-picker {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 10px;
      margin: 8px 0 4px;
    }
    .char-picker .pill-btn {
      min-width: 48px;
      justify-content: center;
    }
    .char-preview-wrap {
      width: min(240px, 48vw);
      height: min(280px, 46vw);
      display: grid;
      place-items: center;
      background: transparent;
      border: none;
      border-radius: 0;
      overflow: visible;
    }
    .char-preview-wrap img {
      max-width: 100%;
      max-height: 100%;
      width: auto;
      height: auto;
      object-fit: contain;
      image-rendering: pixelated;
      background: transparent;
    }
    .char-picker-label {
      text-align: center;
      font-size: 12px;
      letter-spacing: 0.1em;
      text-transform: uppercase;
      color: var(--page-text);
      margin: 0 0 12px;
    }
    .welcome-overlay {
      flex-direction: column;
      justify-content: center;
      align-items: center;
      gap: 10px;
      padding-top: 24px;
      padding-bottom: 24px;
    }
    .welcome-stack {
      display: flex;
      flex-direction: column;
      align-items: center;
      width: min(860px, 100%);
      max-height: min(92vh, 980px);
    }
    .welcome-antar {
      display: block;
      width: min(210px, 42vw);
      height: auto;
      margin: 0 auto 8px;
      background: none;
      border: none;
      box-shadow: none;
      object-fit: contain;
      image-rendering: auto;
      flex: 0 0 auto;
    }
    .welcome-panel {
      width: min(860px, 100%);
      max-width: none;
      max-height: min(70vh, 720px);
    }
    @media (max-width: 900px), (pointer: coarse) {
      .welcome-antar { width: min(140px, 34vw); }
      .welcome-panel { max-height: min(62vh, 640px); padding: 16px; }
      .char-preview-wrap {
        width: min(180px, 42vw);
        height: min(200px, 44vw);
      }
      .overlay .panel.side {
        width: min(400px, calc(100vw - 24px));
        margin: 0 auto;
      }
    }
  </style>
</head>
<body class="game-page">
  <div class="top-left-controls">
    <button id="back-btn" class="top-btn" type="button">back</button>
    <button id="restart-btn" class="top-btn" type="button">restart</button>
  </div>
  <div class="top-right-controls">
    <button id="fullscreen-btn" class="top-btn" type="button">full screen</button>
    <img class="header-logo" src="hosq_logo.png" alt="hosq">
  </div>

  <canvas id="game-canvas" aria-label="Road to Jrvezh"></canvas>
  <div class="stage-banner hidden" id="stage-banner">
    <h2 id="banner-title"></h2>
    <p id="banner-sub"></p>
  </div>
  <div class="hud">
    <div class="hud-pill" id="hud-stage">stage: 1 · road</div>
    <div class="hud-pill" id="hud-hint">Welcome</div>
    <div class="hud-pill" id="hud-controls">← → move · Space jump</div>
  </div>
  <div class="toast" id="toast"></div>

  <!-- Welcome -->
  <div class="overlay open welcome-overlay" id="overlay-start">
    <div class="welcome-stack">
      <img class="welcome-antar" src="assets/stage-1/antar.png" alt="Antar">
      <div class="panel welcome-panel">
        <div class="eyebrow">open call</div>
        <h1>Tanits Toon '26 Open Call</h1>
        <p class="copy">Tanits Toon is an annual New Year's celebration for the hosq community and friends.</p>
        <p class="copy">
          We have a budget for this. We split it equally to 20 parts. And give it away to our community
          to create a collective experience from individual parts. You will create one of this parts.
        </p>
        <p class="copy">It will be the first ever happening in Antar, new hosq space in Jrvezh.</p>
        <p class="copy">
          Each participating team receives the 5×5 meters space with the table inside and budget.
          There is gonna be 20 such spaces for 20 teams.
        </p>
        <p class="copy">This format is named: Ksan Seghan (Twenty Tables)</p>
        <div class="actions">
          <button class="pill-btn primary" id="play-btn" type="button">PLAY</button>
        </div>
      </div>
    </div>
  </div>

  <!-- Character -->
  <div class="overlay" id="overlay-character">
    <div class="panel char-layout">
      <div class="char-stage">
        <div class="char-picker">
          <button class="pill-btn" id="char-prev-btn" type="button" aria-label="Previous character">←</button>
          <div class="char-preview-wrap">
            <img id="char-preview-img" alt="Selected character">
          </div>
          <button class="pill-btn" id="char-next-btn" type="button" aria-label="Next character">→</button>
        </div>
        <p class="char-picker-label" id="char-picker-label">Character 1 / 5</p>
      </div>
      <div>
        <div class="eyebrow">Who are you?</div>
        <h2>Choose your character</h2>
        <div class="error" data-error></div>
        <div class="field-grid one">
          <div class="field"><label for="lead-name">Name</label><input id="lead-name" data-bind="leadName" type="text" placeholder="Your name"></div>
          <div class="field"><label for="lead-telegram">Your Telegram nickname</label><input id="lead-telegram" data-bind="leadTelegram" type="text" placeholder="@handle"></div>
          <div class="field"><label for="lead-email">Your email</label><input id="lead-email" data-bind="leadEmail" type="email" placeholder="you@email.com"></div>
          <div class="field"><label for="lead-links">Portfolio / Instagram link</label><input id="lead-links" data-bind="leadLinks" type="text" placeholder="https://..."></div>
        </div>
        <div class="actions">
          <button class="pill-btn primary" id="lets-go-btn" type="button">Let's go</button>
        </div>
      </div>
    </div>
  </div>

  <!-- Team sidebar -->
  <div class="overlay soft" id="overlay-team">
    <div class="panel side">
      <h2>Your Teammates Info</h2>
      <p class="copy">There should be at least 2 team members for a project</p>
      <div class="error" data-error></div>
      <div class="team-chips" id="team-preview"></div>
      <div class="field-grid one">
        <div class="field"><label for="member-name">Teammate name</label><input id="member-name" type="text" placeholder="Name"></div>
        <div class="field"><label for="member-telegram">Telegram</label><input id="member-telegram" type="text" placeholder="@handle"></div>
      </div>
      <div class="actions">
        <button class="pill-btn primary" id="add-member-btn" type="button">add member</button>
      </div>
    </div>
  </div>

  <div class="controls-hint" id="controls-hint">Controls:
← → to move left and right
↑ ↓ to move back and forward
Space to jump.</div>

  <div class="team-ready-center" id="team-ready-center">
    <button class="pill-btn primary attention" id="team-ready-btn" type="button">team ready</button>
  </div>

  <script src="shared.js?v=24"></script>
  <script>
  (() => {
    const S = window.TanitsShared;
    const state = S.loadState();
    const CHAR_COUNT = S.CHAR_COUNT || 8;
    if (!state.characterId || state.characterId < 1 || state.characterId > CHAR_COUNT) state.characterId = 1;

    const canvas = document.getElementById("game-canvas");
    const ctx = canvas.getContext("2d");

    const CHAR_SRCS = Array.from({ length: CHAR_COUNT }, (_, i) => "assets/stage-1/character-" + (i + 1) + ".png");
    const charImgs = CHAR_SRCS.map((src) => {
      const img = new Image();
      img.src = src;
      return img;
    });

    const game = {
      mode: "title",
      runnerPhase: "team",
      player: { x: 120, y: 0, vy: 0, grounded: true, walk: 0, characterId: state.characterId },
      scroll: 0,
      speed: 260,
      treeX: 1100,
      antarX: 2400,
      antarW: 280,
      antarH: 360,
      santas: [],
      teammates: [],
      keys: {},
      antarImg: null,
      anim: 0,
      groundY: 0
    };
    let W = 0, H = 0, dpr = 1, lastTs = 0;

    function otherCharacterIds(leadId) {
      return Array.from({ length: CHAR_COUNT }, (_, i) => i + 1).filter((id) => id !== leadId);
    }

    function refreshTeamReadyUI() {
      const ready = document.getElementById("team-ready-center");
      const show = game.mode === "paused" && (state.members || []).length >= 1;
      ready.classList.toggle("show", show);
    }

    function refreshCharPreview() {
      const img = document.getElementById("char-preview-img");
      const id = state.characterId;
      img.src = CHAR_SRCS[id - 1];
      document.getElementById("char-picker-label").textContent = "Character " + id + " / " + CHAR_COUNT;
    }

    function shiftCharacter(delta) {
      let id = state.characterId + delta;
      if (id < 1) id = CHAR_COUNT;
      if (id > CHAR_COUNT) id = 1;
      state.characterId = id;
      S.saveState(state);
      refreshCharPreview();
    }

    function charH() {
      return Math.min(H * 0.24, 160) * 0.7;
    }

    /** Horizontal gaps so lead + teammates never overlap; all same size */
    function syncTeammates() {
      const pool = otherCharacterIds(state.characterId);
      const h = charH();
      const leadW = charSize(charImgs[state.characterId - 1], h).w;
      let cursor = leadW / 2 + 18;
      const prev = game.teammates || [];
      game.teammates = (state.members || []).map((m, i) => {
        const characterId = pool[i % pool.length];
        const mateW = charSize(charImgs[characterId - 1], h).w;
        cursor += mateW / 2;
        const offset = cursor;
        cursor += mateW / 2 + 22;
        const old = prev[i];
        return {
          name: m.name,
          characterId,
          offset,
          // lag behind the lead for a light delay
          x: old && typeof old.x === "number" ? old.x : game.player.x - offset,
          delay: 0.12 + i * 0.08
        };
      });
    }

    function updateMatePositions(dt) {
      game.teammates.forEach((tm) => {
        const target = game.player.x - tm.offset;
        const follow = Math.min(1, (dt || 0.016) / Math.max(0.05, tm.delay));
        tm.x += (target - tm.x) * follow;
      });
    }

    function drawNameTag(name, feetX, topY) {
      const label = S.escapeText(name) || "friend";
      ctx.save();
      ctx.font = "11px Lexend, sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      const padX = 8;
      const w = Math.max(36, ctx.measureText(label).width + padX * 2);
      const h = 20;
      const x = feetX - w / 2;
      const y = topY - h - 6;
      ctx.fillStyle = S.theme().bg;
      ctx.strokeStyle = S.theme().text;
      ctx.lineWidth = 1;
      ctx.beginPath();
      const r = 8;
      ctx.moveTo(x + r, y);
      ctx.arcTo(x + w, y, x + w, y + h, r);
      ctx.arcTo(x + w, y + h, x, y + h, r);
      ctx.arcTo(x, y + h, x, y, r);
      ctx.arcTo(x, y, x + w, y, r);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      // tiny tail
      ctx.beginPath();
      ctx.moveTo(feetX - 5, y + h);
      ctx.lineTo(feetX, y + h + 6);
      ctx.lineTo(feetX + 5, y + h);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = S.theme().text;
      ctx.fillText(label, feetX, y + h / 2);
      ctx.restore();
    }

    /** Uniform box size for every character sprite */
    function charSize(img, targetH) {
      const box = targetH;
      if (!img || !img.complete || !img.naturalWidth) return { w: box * 0.7, h: box, box };
      const ratio = img.naturalWidth / img.naturalHeight;
      let h = box;
      let w = h * ratio;
      if (w > box) {
        w = box;
        h = w / ratio;
      }
      return { w, h, box };
    }

    /** Draw sprite with feet on ground; all characters share the same target height box */
    function drawCharOnGround(img, feetX, feetY, targetH, bob) {
      if (!img || !img.complete || !img.naturalWidth) return null;
      const { w, h, box } = charSize(img, targetH);
      const y = feetY - box + (box - h) + (bob || 0);
      ctx.drawImage(img, feetX - w / 2, y, w, h);
      return { x: feetX, y: feetY - box + (bob || 0), w: box, h: box };
    }

    function showControlsHint(on) {
      document.getElementById("controls-hint").classList.toggle("show", !!on);
    }

    function startCharacter() {
      game.mode = "character";
      S.startIntroMusic();
      S.openOverlay("overlay-character");
      showControlsHint(false);
      S.setBanner("Choose your character");
      S.setSceneHint("Scroll through the designs, then fill in a short profile.");
      refreshCharPreview();
    }

    function startTeamRun() {
      game.mode = "runner";
      game.runnerPhase = "team";
      game.scroll = 0;
      game.speed = 0; // walk yourself to the glowing tree with ← →
      game.player = {
        x: 140,
        y: 0,
        vy: 0,
        grounded: true,
        walk: 0,
        characterId: state.characterId
      };
      game.treeX = 920;
      game.santas = [];
      game.teammates = [];
      document.getElementById("team-ready-center").classList.remove("show");
      showControlsHint(true);
      S.closeOverlays();
      S.startBgMusic();
      S.setBanner("Your Team");
      S.setSceneHint("Walk to the glowing team tree");
      S.toast("Walk to the tree");
    }

    function openTeamPanel() {
      game.mode = "paused";
      S.renderTeamPreview(state, "team-preview", refreshTeamReadyUI);
      S.showError(document.getElementById("overlay-team"), "");
      S.openOverlay("overlay-team");
      refreshTeamReadyUI();
      showControlsHint(true);
      S.setBanner("Your Team");
      S.setSceneHint("add you teammates");
    }

    function startRoadRun() {
      syncTeammates();
      game.mode = "runner";
      game.runnerPhase = "road";
      game.scroll = 0;
      game.speed = 260; // dinosaur-style auto-run starts after team is ready
      game.player.x = 140;
      game.player.y = 0;
      game.player.vy = 0;
      game.player.grounded = true;
      // 1.5× longer gaps between Santas (was ~260)
      game.santas = [520, 910, 1300, 1690, 2080].map((x, i) => ({
        x, w: 46, h: 58, passed: false, bounce: i
      }));
      game.antarX = 2700;
      document.getElementById("team-ready-center").classList.remove("show");
      showControlsHint(false);
      S.closeOverlays();
      S.setBanner("Road to Antar");
      S.setSceneHint("Don't get disturbed by angry Santas.");
    }

    function finishStage1() {
      if (game.runnerPhase === "done") return;
      game.runnerPhase = "done";
      state.stage1Done = true;
      S.saveState(state);
      S.toast("Entering Antar…");
      setTimeout(() => { window.location.href = S.stageHref("stage-2-room.html"); }, 600);
    }

    function tryJump() {
      if (game.mode !== "runner") return;
      if (document.getElementById("overlay-team").classList.contains("open")) return;
      if (!game.player.grounded) return;
      game.player.vy = -520;
      game.player.grounded = false;
    }

    function keyOn(k) {
      return !!(game.keys[k] || (S.touchKeys && S.touchKeys[k]));
    }

    function layoutAntar() {
      const img = game.antarImg;
      const gy = game.groundY || H * 0.72;
      // Feet on the shared ground line; keep crown in the sky band above it
      const h = Math.max(120, Math.min(gy - H * 0.06, H * 0.66, 520));
      let w = h * 0.8;
      if (img && img.complete && img.naturalWidth) {
        w = h * (img.naturalWidth / img.naturalHeight);
      }
      game.antarH = h;
      game.antarW = w;
      // Sink building 0.3× its height below the previous standing line
      game.antarSink = h * 0.3;
      return { w, h };
    }

    function updateRunner(dt) {
      game.groundY = H * 0.72;
      const p = game.player;
      p.vy += 1600 * dt;
      p.y += p.vy * dt;
      if (p.y >= 0) { p.y = 0; p.vy = 0; p.grounded = true; }
      p.walk += dt * 12;

      // ← → move (team phase: walk the world yourself; road: nudge + auto-scroll)
      let mx = 0;
      if (keyOn("ArrowLeft") || keyOn("a") || keyOn("A")) mx -= 1;
      if (keyOn("ArrowRight") || keyOn("d") || keyOn("D")) mx += 1;
      if (keyOn(" ") || keyOn("Space")) tryJump();

      if (game.runnerPhase === "team") {
        if (mx) {
          // Move through the world toward the glowing tree
          game.scroll = Math.max(0, game.scroll + mx * 220 * dt);
          p.walk += dt * 12;
        }
        const treeScreen = game.treeX - game.scroll + 80;
        if (treeScreen < p.x + 50) {
          game.scroll = game.treeX - (p.x + 20);
          openTeamPanel();
        }
      }

      if (game.runnerPhase === "road") {
        if (mx) p.x = Math.max(70, Math.min(W * 0.55, p.x + mx * 180 * dt));
        game.scroll += game.speed * dt;
      }

      if (game.runnerPhase === "road") {
        const charH = Math.min(H * 0.22, 150) * 0.7;
        game.santas.forEach((s) => {
          const sx = s.x - game.scroll + 80;
          const sy = game.groundY - s.h;
          const px = p.x;
          const py = game.groundY - charH + p.y;
          if (!s.passed && sx < px + 28 && sx + s.w > px && sy < py + charH && sy + s.h > py + 8) {
            game.scroll -= 40;
            p.vy = -280;
            p.grounded = false;
            S.toast("Angry Santa! Jump!");
          }
          if (!s.passed && sx + s.w < px - 10) s.passed = true;
        });

        layoutAntar();
        const antarScreen = game.antarX - game.scroll;
        // When Antar enters the right side of the screen, start the entrance sequence
        if (antarScreen < W - 40) {
          game.runnerPhase = "arrive";
          S.setBanner("Antar");
          S.setSceneHint("Keep going · enter Antar");
        }
      }

      if (game.runnerPhase === "arrive") {
        // World keeps scrolling; characters keep running toward / into Antar
        game.scroll += Math.max(180, game.speed * 0.85) * dt;
        p.x += 55 * dt;
        layoutAntar();
        const antarLeft = game.antarX - game.scroll;
        const doorX = antarLeft + game.antarW * 0.42;
        if (p.x >= doorX || antarLeft + game.antarW * 0.2 < 40) finishStage1();
      }
    }

    function drawSky() {
      const t = S.theme();
      ctx.fillStyle = t.bg;
      ctx.fillRect(0, 0, W, H);
      for (let i = 0; i < 40; i++) {
        const x = ((i * 97 + game.anim * 30) % (W + 40)) - 20;
        const y = ((i * 53 + game.anim * (20 + i % 5)) % (H * 0.7));
        ctx.fillStyle = t.text;
        ctx.globalAlpha = 0.45;
        ctx.fillRect(x, y, 2, 2);
        ctx.globalAlpha = 1;
      }
    }

    function drawGround() {
      const t = S.theme();
      const gy = game.groundY;
      const grass = t.success || "#37A279";
      const snow = t.text || "#F3F7EA";
      // Grass bank
      ctx.fillStyle = grass;
      ctx.fillRect(0, gy, W, H - gy);
      // Soft snow patches + drifts along the ground line
      ctx.fillStyle = snow;
      const scroll = game.scroll || 0;
      for (let i = -1; i < Math.ceil(W / 70) + 2; i++) {
        const x = ((i * 70 - (scroll * 0.55) % 70));
        const hump = 10 + (i % 3) * 4;
        ctx.beginPath();
        ctx.ellipse(x + 20, gy + 6, 28 + (i % 4) * 4, hump, 0, Math.PI, Math.PI * 2);
        ctx.fill();
        ctx.fillRect(x + 8, gy + 4, 36 + (i % 5) * 3, 5);
      }
      // Thin snow edge on the shared floor line
      ctx.fillRect(0, gy - 2, W, 4);
      // Scattered snow flecks
      for (let i = 0; i < 28; i++) {
        const x = ((i * 53 - scroll * 0.4) % (W + 40)) - 20;
        const y = gy + 14 + ((i * 17) % Math.max(8, H - gy - 20));
        ctx.fillRect(x, y, 3, 2);
      }
    }

    function drawAntarForeground() {
      const t = S.theme();
      const { w, h } = layoutAntar();
      const x = game.antarX - game.scroll;
      const y = game.groundY - h + (game.antarSink || h * 0.3);
      if (game.antarImg && game.antarImg.complete) {
        ctx.drawImage(game.antarImg, x, y, w, h);
      } else {
        ctx.fillStyle = t.text;
        ctx.fillRect(x, y, w, h);
      }
    }

    function drawRunner() {
      const t = S.theme();
      drawSky();
      drawGround();

      // distant grassy hills with snow caps
      ctx.fillStyle = t.success;
      for (let i = 0; i < 6; i++) {
        const hx = ((i * 220 - game.scroll * 0.3) % (W + 220));
        ctx.beginPath();
        ctx.ellipse(hx, game.groundY, 120, 36, 0, Math.PI, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = t.text;
        ctx.beginPath();
        ctx.ellipse(hx, game.groundY - 10, 48, 10, 0, Math.PI, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = t.success;
      }

      ctx.textBaseline = "bottom";
      ctx.textAlign = "center";
      // Only one team tree — during the walk-to-tree phase (2× size)
      if (game.runnerPhase === "team") {
        const sx = game.treeX - game.scroll + 80;
        const pulse = 0.45 + 0.35 * Math.sin(game.anim * 4);
        const bob = Math.sin(game.anim * 3) * 4;
        const treeSize = 192;
        ctx.save();
        ctx.shadowColor = "#9C98BC";
        ctx.shadowBlur = 28 + 18 * Math.sin(game.anim * 5);
        ctx.globalAlpha = pulse;
        ctx.font = treeSize + "px serif";
        ctx.fillText("🎄", sx, game.groundY + bob);
        ctx.restore();
        ctx.font = treeSize + "px serif";
        ctx.globalAlpha = 1;
        ctx.fillText("🎄", sx, game.groundY + bob);
        drawNameTag("team tree", sx, game.groundY - treeSize * 0.72 + bob);
        ctx.textBaseline = "bottom";
      }

      game.santas.forEach((s) => {
        const sx = s.x - game.scroll + 80;
        const bob = Math.sin(game.anim * 6 + s.bounce) * 3;
        ctx.font = "48px serif";
        ctx.fillStyle = t.text;
        ctx.fillText("🎅", sx + 22, game.groundY + bob);
        ctx.fillStyle = t.accent;
        ctx.fillRect(sx + 8, game.groundY - 48 + bob, 28, 4);
      });
      ctx.textAlign = "left";
      ctx.textBaseline = "alphabetic";

      // Characters share the same ground line and size; mates lag slightly
      syncTeammates();
      const h = charH();
      const feetY = game.groundY + game.player.y;
      const bob = game.player.grounded ? Math.sin(game.player.walk) * 2 : 0;

      game.teammates.forEach((tm, i) => {
        const img = charImgs[tm.characterId - 1];
        const mateBob = Math.sin(game.player.walk * 0.9 + i) * 2;
        const drawn = drawCharOnGround(img, tm.x, feetY, h, mateBob);
        if (drawn) drawNameTag(tm.name, tm.x, drawn.y);
      });
      const leadDrawn = drawCharOnGround(charImgs[game.player.characterId - 1], game.player.x, feetY, h, bob);
      if (leadDrawn) drawNameTag(state.leadName || "You", game.player.x, leadDrawn.y);

      // Antar at the end — drawn in the foreground so the team runs into it
      if (game.runnerPhase === "road" || game.runnerPhase === "arrive") {
        drawAntarForeground();
      }
    }

    function draw() {
      ctx.clearRect(0, 0, W, H);
      game.groundY = H * 0.72;
      if (game.mode === "title" || game.mode === "character" || game.mode === "paused") {
        drawSky();
        drawGround();
        if (game.mode === "character") {
          drawCharOnGround(
            charImgs[state.characterId - 1],
            W * 0.72,
            game.groundY,
            Math.min(H * 0.28, 180) * 0.7,
            Math.sin(game.anim * 4) * 2
          );
        }
        if (game.mode === "paused") {
          // One tree behind the team panel (2× size)
          const treeX = Math.min(W * 0.62, 420);
          const bob = Math.sin(game.anim * 3) * 3;
          const treeSize = 192;
          ctx.save();
          ctx.shadowColor = "#9C98BC";
          ctx.shadowBlur = 22;
          ctx.font = treeSize + "px serif";
          ctx.textAlign = "center";
          ctx.textBaseline = "bottom";
          ctx.fillText("🎄", treeX, game.groundY + bob);
          ctx.restore();
          drawNameTag("team tree", treeX, game.groundY - treeSize * 0.72 + bob);
          ctx.textAlign = "left";
          ctx.textBaseline = "alphabetic";
          syncTeammates();
          const h = charH();
          const lead = drawCharOnGround(charImgs[state.characterId - 1], 160, game.groundY, h, 0);
          if (lead) drawNameTag(state.leadName || "You", 160, lead.y);
          game.teammates.forEach((tm) => {
            const drawn = drawCharOnGround(charImgs[tm.characterId - 1], 160 - tm.offset, game.groundY, h, 0);
            if (drawn) drawNameTag(tm.name, 160 - tm.offset, drawn.y);
          });
        }
      } else {
        drawRunner();
      }
    }

    function update(dt) {
      game.anim += dt;
      if (game.mode === "runner") {
        updateRunner(dt);
        updateMatePositions(dt);
      }
    }

    function loop(ts) {
      const dt = Math.min(0.033, (ts - lastTs) / 1000 || 0.016);
      lastTs = ts;
      update(dt);
      draw();
      requestAnimationFrame(loop);
    }

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = window.innerWidth; H = window.innerHeight;
      canvas.width = Math.floor(W * dpr); canvas.height = Math.floor(H * dpr);
      canvas.style.width = W + "px"; canvas.style.height = H + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      game.groundY = H * 0.72;
      layoutAntar();
    }

    document.getElementById("play-btn").addEventListener("click", startCharacter);
    document.getElementById("char-prev-btn").addEventListener("click", () => shiftCharacter(-1));
    document.getElementById("char-next-btn").addEventListener("click", () => shiftCharacter(1));
    document.getElementById("lets-go-btn").addEventListener("click", () => {
      S.syncStateFromDom(state);
      const overlay = document.getElementById("overlay-character");
      if (!S.escapeText(state.leadName)) { S.showError(overlay, "Enter your name."); return; }
      if (!S.escapeText(state.leadTelegram) && !S.escapeText(state.leadEmail)) {
        S.showError(overlay, "Add Telegram or email."); return;
      }
      S.showError(overlay, "");
      S.saveState(state);
      game.player.characterId = state.characterId;
      startTeamRun();
    });
    document.getElementById("add-member-btn").addEventListener("click", () => {
      const name = S.escapeText(document.getElementById("member-name").value);
      const telegram = S.escapeText(document.getElementById("member-telegram").value);
      const overlay = document.getElementById("overlay-team");
      if (!name) { S.showError(overlay, "Enter a teammate name."); return; }
      state.members.push({ name, telegram });
      document.getElementById("member-name").value = "";
      document.getElementById("member-telegram").value = "";
      S.saveState(state);
      S.renderTeamPreview(state, "team-preview", refreshTeamReadyUI);
      syncTeammates();
      refreshTeamReadyUI();
      S.showError(overlay, "");
      S.toast(name + " joined the team");
    });
    document.getElementById("team-ready-btn").addEventListener("click", () => {
      if ((1 + state.members.length) < 2) {
        S.showError(document.getElementById("overlay-team"), "There should be at least 2 team members for a project.");
        return;
      }
      S.showError(document.getElementById("overlay-team"), "");
      S.saveState(state);
      startRoadRun();
    });

    window.addEventListener("keydown", (e) => {
      if (S.isTyping(e.target) || S.isTyping(document.activeElement)) return;
      if (["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", " "].includes(e.key) || e.code === "Space") e.preventDefault();
      game.keys[e.key] = true;
      if (e.key === " " || e.code === "Space") tryJump();
      if (game.mode === "character") {
        if (e.key === "ArrowLeft") shiftCharacter(-1);
        if (e.key === "ArrowRight") shiftCharacter(1);
      }
    });
    window.addEventListener("keyup", (e) => {
      game.keys[e.key] = false;
      if (e.code === "Space") game.keys[" "] = false;
    });
    window.addEventListener("resize", resize);

    S.bindInputs(state);
    S.syncInputs(state);
    S.renderTeamPreview(state, "team-preview", refreshTeamReadyUI);
    S.wireChrome();
    refreshCharPreview();
    refreshTeamReadyUI();
    showControlsHint(false);
    S.setBanner("");
    S.setSceneHint("");

    const antar = new Image();
    antar.onload = () => { game.antarImg = antar; layoutAntar(); };
    antar.src = "assets/stage-1/antar.png";

    resize();
    requestAnimationFrame(loop);
  })();
  </script>
</body>
</html>
