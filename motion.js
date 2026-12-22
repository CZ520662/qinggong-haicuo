(() => {
  "use strict";

  const DURATION = 5000;
  const REST = 420;
  const imageCache = new Map();
  const stages = new Map();
  let mode = "static";
  let paused = false;
  let frameRequest = 0;
  let previousTime = 0;

  function currentItem(stage) {
    return stage.items[stage.index];
  }

  function loadImage(id) {
    if (imageCache.has(id)) return imageCache.get(id);
    const image = new Image();
    image.decoding = "async";
    image.src = `motion/${id}.png?v=5`;
    imageCache.set(id, image);
    return image;
  }

  function preload(stage) {
    for (let offset = 0; offset < 4; offset++) {
      const item = stage.items[(stage.index + offset) % stage.items.length];
      if (item) loadImage(item.id);
    }
  }

  function makeElement(tag, className, text = "") {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (text) element.textContent = text;
    return element;
  }

  function buildStage(hall) {
    const rail = $(`#${hall}-rail`);
    const panel = rail.closest(".hall-page");
    const stage = makeElement("section", "motion-stage");
    stage.id = `${hall}-motion`;
    stage.hidden = true;
    stage.dataset.motionHall = hall;
    stage.setAttribute("aria-label", t("motionDynamic"));

    const canvas = makeElement("canvas", "motion-canvas");
    canvas.tabIndex = 0;
    canvas.setAttribute("role", "button");
    const pause = makeElement("button", "motion-pause", t("motionPause"));
    pause.type = "button";
    pause.dataset.motionPause = "";
    const count = makeElement("span", "motion-count");
    const tools = makeElement("div", "motion-tools");
    tools.append(count, pause);

    const info = makeElement("div", "motion-info");
    const kicker = makeElement("span", "motion-kicker", t("motionKicker"));
    const number = makeElement("span", "motion-number");
    const title = makeElement("h3", "motion-title");
    const names = makeElement("p", "motion-names");
    const open = makeElement("button", "motion-open", t("motionOpen"));
    open.type = "button";
    open.innerHTML = `<span>${escapeHTML(t("motionOpen"))}</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14m-5-5 5 5-5 5"/></svg>`;
    info.append(kicker, number, title, names, open);

    const hint = makeElement("p", "motion-hint", t("motionHint"));
    const progress = makeElement("span", "motion-progress");
    const progressTrack = makeElement("div", "motion-progress-track");
    progressTrack.append(progress);
    stage.append(canvas, tools, info, hint, progressTrack);
    rail.before(stage);

    const record = {
      hall, panel, stage, canvas, ctx: canvas.getContext("2d"), count, title, names, number,
      open, hint, pause, progress, items: hallItems(hall), index: 0, elapsed: 0,
      width: 0, height: 0, dpr: 1, hit: null, exitSplash: false, entrySplash: false,
      particles: [], rings: [], background: document.createElement("canvas")
    };
    stages.set(hall, record);
    updateInfo(record);
    preload(record);

    canvas.addEventListener("click", (event) => {
      const point = canvasPoint(record, event);
      if (hitTest(record, point.x, point.y)) openSpecies(currentItem(record).id);
    });
    canvas.addEventListener("mousemove", (event) => {
      const point = canvasPoint(record, event);
      canvas.classList.toggle("is-over-species", hitTest(record, point.x, point.y));
    });
    canvas.addEventListener("mouseleave", () => canvas.classList.remove("is-over-species"));
    canvas.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openSpecies(currentItem(record).id);
      }
    });

    const resize = () => resizeStage(record);
    if (window.ResizeObserver) new ResizeObserver(resize).observe(stage);
    else window.addEventListener("resize", resize);
  }

  function buildSwitch(hall) {
    const toolbar = $(`#${hall}-rail`).closest(".hall-page").querySelector(".hall-toolbar");
    const group = makeElement("div", "hall-view-switch");
    group.setAttribute("role", "group");
    group.setAttribute("aria-label", t("motionModeLabel"));
    ["static", "dynamic"].forEach((value) => {
      const button = makeElement("button", "hall-view-button", t(value === "static" ? "motionStatic" : "motionDynamic"));
      button.type = "button";
      button.dataset.motionMode = value;
      button.dataset.hall = hall;
      button.setAttribute("aria-pressed", String(value === mode));
      group.append(button);
    });
    toolbar.prepend(group);
  }

  function updateInfo(stage) {
    const item = currentItem(stage);
    if (!item) return;
    stage.stage.dataset.currentSpecies = item.id;
    stage.number.textContent = `NO. ${String(item.id - 1).padStart(3, "0")} · ${String(stage.index + 1).padStart(2, "0")} / ${stage.items.length}`;
    stage.title.textContent = ancientDisplayName(item);
    stage.names.textContent = `${catalogLabel(item)}${item.latin ? ` · ${item.latin}` : ""}`;
    stage.open.dataset.species = item.id;
    stage.open.setAttribute("aria-label", `${t("viewRecord")}: ${ancientDisplayName(item)}`);
    stage.canvas.setAttribute("aria-label", `${t("motionHint")} ${ancientDisplayName(item)}`);
    stage.count.textContent = `${String(stage.index + 1).padStart(2, "0")} / ${stage.items.length}`;
    stage.hint.textContent = t("motionHint");
    stage.pause.textContent = paused ? t("motionResume") : t("motionPause");
    stage.open.querySelector("span").textContent = t("motionOpen");
    stage.stage.setAttribute("aria-label", `${t("motionDynamic")} · ${ancientDisplayName(item)}`);
    stage.stage.querySelector(".motion-kicker").textContent = t("motionKicker");
  }

  function updateSwitches() {
    $$('[data-motion-mode]').forEach((button) => {
      const active = button.dataset.motionMode === mode;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", String(active));
    });
    stages.forEach((stage) => {
      const dynamic = mode === "dynamic";
      stage.panel.dataset.hallView = mode;
      stage.stage.hidden = !dynamic;
      $(`#${stage.hall}-rail`).hidden = dynamic;
      stage.panel.querySelector(".search-box").hidden = dynamic;
      stage.panel.querySelector(".rail-controls").hidden = dynamic;
      $(`#${stage.hall}-empty`).hidden = dynamic || $(`#${stage.hall}-rail`).children.length > 0;
      updateInfo(stage);
      if (dynamic) {
        resizeStage(stage);
        preload(stage);
      }
    });
  }

  function setMode(value) {
    if (!["static", "dynamic"].includes(value)) return;
    mode = value;
    try { localStorage.setItem("hct-hall-view", mode); } catch (_) { /* 无存储时仅在本次会话生效。 */ }
    updateSwitches();
    previousTime = 0;
    if (mode === "dynamic") {
      const stage = activeStage();
      if (stage) {
        resizeStage(stage);
        drawStage(stage);
      }
      ensureLoop();
    } else if (frameRequest) {
      cancelAnimationFrame(frameRequest);
      frameRequest = 0;
    }
  }

  function activeStage() {
    const stage = stages.get(state.page);
    return stage && !stage.panel.hidden ? stage : null;
  }

  function resizeStage(stage) {
    if (stage.stage.hidden) return;
    const rect = stage.canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = Math.round(rect.width);
    const height = Math.round(rect.height);
    if (stage.width === width && stage.height === height && stage.dpr === dpr) return;
    stage.width = width;
    stage.height = height;
    stage.dpr = dpr;
    stage.canvas.width = Math.round(width * dpr);
    stage.canvas.height = Math.round(height * dpr);
    stage.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    makeBackground(stage);
    drawStage(stage);
  }

  function randomGenerator(seed) {
    return () => {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      return seed / 4294967296;
    };
  }

  function makeBackground(stage) {
    const { width, height, dpr, background } = stage;
    background.width = Math.round(width * dpr);
    background.height = Math.round(height * dpr);
    const ctx = background.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const waterY = height * 0.675;
    const sky = ctx.createLinearGradient(0, 0, 0, height);
    sky.addColorStop(0, "#ece7d4");
    sky.addColorStop(0.54, "#d5ddcf");
    sky.addColorStop(0.68, "#9eb8ae");
    sky.addColorStop(1, "#416f6b");
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, width, height);

    drawMountains(ctx, width, height, waterY);
    const wash = ctx.createLinearGradient(0, waterY, 0, height);
    wash.addColorStop(0, "rgba(205,220,203,.26)");
    wash.addColorStop(0.42, "rgba(46,94,88,.12)");
    wash.addColorStop(1, "rgba(14,54,54,.30)");
    ctx.fillStyle = wash;
    ctx.fillRect(0, waterY, width, height - waterY);

    const random = randomGenerator(94);
    for (let index = 0; index < Math.round(width * height / 1250); index++) {
      const x = random() * width;
      const y = random() * height;
      const size = random() * 1.3 + 0.25;
      ctx.fillStyle = random() > 0.52 ? "rgba(36,62,53,.055)" : "rgba(255,250,224,.08)";
      ctx.fillRect(x, y, size, size);
    }
    const vignette = ctx.createRadialGradient(width / 2, height * 0.43, width * 0.12, width / 2, height * 0.43, width * 0.72);
    vignette.addColorStop(0, "rgba(246,240,211,0)");
    vignette.addColorStop(1, "rgba(25,50,43,.13)");
    ctx.fillStyle = vignette;
    ctx.fillRect(0, 0, width, height);
  }

  function drawMountains(ctx, width, height, waterY) {
    const layers = [
      { base: 0.53, alpha: 0.055, offset: 0.02 },
      { base: 0.60, alpha: 0.075, offset: 0.14 },
      { base: 0.655, alpha: 0.09, offset: 0.28 }
    ];
    layers.forEach((layer, layerIndex) => {
      ctx.beginPath();
      ctx.moveTo(0, waterY);
      const segments = 9;
      for (let index = 0; index <= segments; index++) {
        const x = (index / segments) * width;
        const peak = Math.abs(Math.sin(index * 1.71 + layer.offset)) * height * (0.11 + layerIndex * 0.015);
        const shoulder = Math.sin(index * 0.83 + layer.offset) * height * 0.035;
        const y = height * layer.base - peak - shoulder;
        if (index === 0) ctx.lineTo(x, y);
        else {
          const previousX = ((index - 0.5) / segments) * width;
          ctx.quadraticCurveTo(previousX, y - height * 0.04, x, y);
        }
      }
      ctx.lineTo(width, waterY);
      ctx.closePath();
      ctx.fillStyle = `rgba(40,72,64,${layer.alpha})`;
      ctx.fill();
    });
  }

  function drawWaves(stage, time, foreground = false) {
    const { ctx, width, height } = stage;
    const waterY = height * 0.675;
    const lines = foreground ? 5 : 12;
    ctx.save();
    ctx.lineCap = "round";
    for (let index = 0; index < lines; index++) {
      const depth = foreground ? index / 5 : index / 12;
      const y = waterY + (foreground ? 5 + index * 10 : depth * (height - waterY) * 0.92);
      const amplitude = foreground ? 2.5 : 1.5 + depth * 5;
      const speed = foreground ? 0.00042 : 0.00016 + depth * 0.00015;
      ctx.beginPath();
      for (let x = -15; x <= width + 15; x += 12) {
        const wave = Math.sin(x * (0.017 - depth * 0.006) + time * speed + index * 1.9) * amplitude;
        const drift = Math.sin(x * 0.005 - time * speed * 0.6) * amplitude * 0.65;
        if (x === -15) ctx.moveTo(x, y + wave + drift);
        else ctx.lineTo(x, y + wave + drift);
      }
      ctx.strokeStyle = foreground ? `rgba(225,235,215,${0.22 - index * 0.022})` : `rgba(20,66,62,${0.16 - depth * 0.07})`;
      ctx.lineWidth = foreground ? 1.25 : 0.75 + depth * 0.8;
      ctx.stroke();
    }
    ctx.restore();
  }

  function spawnSplash(stage, x, strength) {
    const y = stage.height * 0.675;
    const random = Math.random;
    const amount = Math.round(22 * strength);
    for (let index = 0; index < amount; index++) {
      const angle = -Math.PI * (0.18 + random() * 0.64);
      const speed = (55 + random() * 145) * strength;
      stage.particles.push({
        x: x + (random() - 0.5) * 34,
        y: y - random() * 4,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 0.7 + random() * 0.55,
        age: 0,
        size: 1 + random() * 3.3
      });
    }
    stage.rings.push({ x, y, age: 0, life: 1.35, strength });
  }

  function updateEffects(stage, dt) {
    stage.particles.forEach((particle) => {
      particle.age += dt;
      particle.vy += 260 * dt;
      particle.x += particle.vx * dt;
      particle.y += particle.vy * dt;
    });
    stage.particles = stage.particles.filter((particle) => particle.age < particle.life && particle.y < stage.height + 20);
    stage.rings.forEach((ring) => { ring.age += dt; });
    stage.rings = stage.rings.filter((ring) => ring.age < ring.life);
  }

  function drawEffects(stage) {
    const { ctx } = stage;
    ctx.save();
    stage.rings.forEach((ring) => {
      const progress = ring.age / ring.life;
      ctx.beginPath();
      ctx.ellipse(ring.x, ring.y + 3, 12 + progress * 95 * ring.strength, 3 + progress * 16, 0, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(225,236,217,${(1 - progress) * 0.58})`;
      ctx.lineWidth = 1.4 - progress * 0.7;
      ctx.stroke();
      if (progress < 0.72) {
        ctx.beginPath();
        ctx.ellipse(ring.x, ring.y, 15 + progress * 66, 8 + progress * 38, 0, Math.PI * 1.06, Math.PI * 1.94);
        ctx.strokeStyle = `rgba(37,76,68,${(0.72 - progress) * 0.48})`;
        ctx.lineWidth = 1.2;
        ctx.stroke();
      }
    });
    stage.particles.forEach((particle) => {
      const alpha = Math.max(0, 1 - particle.age / particle.life);
      ctx.beginPath();
      ctx.arc(particle.x, particle.y, particle.size * alpha + 0.45, 0, Math.PI * 2);
      ctx.fillStyle = particle.y < stage.height * 0.665
        ? `rgba(37,76,68,${alpha * 0.5})`
        : `rgba(226,235,215,${alpha * 0.78})`;
      ctx.fill();
    });
    ctx.restore();
  }

  function drawStage(stage, time = performance.now()) {
    if (!stage.width || !stage.height) return;
    const { ctx, width, height } = stage;
    const waterY = height * 0.675;
    ctx.clearRect(0, 0, width, height);
    ctx.drawImage(stage.background, 0, 0, width, height);
    drawWaves(stage, time);
    stage.hit = null;

    const item = currentItem(stage);
    const image = item && loadImage(item.id);
    if (image && image.complete && image.naturalWidth) {
      const progress = Math.min(1, stage.elapsed / DURATION);
      const arc = Math.sin(progress * Math.PI);
      const targetWidth = Math.min(370, Math.max(155, width * 0.31));
      const targetHeight = height * 0.35;
      const baseScale = Math.min(targetWidth / image.naturalWidth, targetHeight / image.naturalHeight);
      const drawWidth = image.naturalWidth * baseScale;
      const drawHeight = image.naturalHeight * baseScale;
      const jumpHeight = height * 0.47 + drawHeight * 0.58;
      const x = width * (0.84 - progress * 0.68);
      const y = waterY + drawHeight * 0.57 - arc * jumpHeight;
      const derivativeY = -Math.cos(progress * Math.PI) * Math.PI * jumpHeight;
      const derivativeX = width * 0.68;
      const angle = Math.max(-1.02, Math.min(1.02, -Math.atan2(derivativeY, derivativeX) * 0.72));
      const alpha = Math.min(1, progress * 16, (1 - progress) * 16);

      ctx.save();
      ctx.beginPath();
      ctx.rect(0, 0, width, waterY + 4);
      ctx.clip();
      ctx.translate(x, y);
      ctx.rotate(angle);
      ctx.globalAlpha = alpha;
      ctx.shadowColor = "rgba(19,49,45,.22)";
      ctx.shadowBlur = 16;
      ctx.shadowOffsetY = 8;
      ctx.drawImage(image, -drawWidth / 2, -drawHeight / 2, drawWidth, drawHeight);
      ctx.restore();
      stage.hit = { x, y, angle, width: drawWidth, height: drawHeight, alpha };
    }

    drawEffects(stage);
    drawWaves(stage, time, true);
    ctx.save();
    const surface = ctx.createLinearGradient(0, waterY - 3, 0, waterY + 18);
    surface.addColorStop(0, "rgba(225,233,211,0)");
    surface.addColorStop(0.45, "rgba(220,231,211,.18)");
    surface.addColorStop(1, "rgba(58,100,91,0)");
    ctx.fillStyle = surface;
    ctx.fillRect(0, waterY - 3, width, 21);
    ctx.restore();
    stage.progress.style.transform = `scaleX(${Math.min(1, stage.elapsed / DURATION)})`;
  }

  function updateStage(stage, dt) {
    stage.elapsed += dt * 1000;
    const progress = stage.elapsed / DURATION;
    if (progress >= 0.055 && !stage.exitSplash) {
      spawnSplash(stage, stage.width * 0.8026, 1);
      stage.exitSplash = true;
    }
    if (progress >= 0.855 && !stage.entrySplash) {
      spawnSplash(stage, stage.width * 0.2586, 1.2);
      stage.entrySplash = true;
    }
    updateEffects(stage, dt);
    if (stage.elapsed >= DURATION + REST) {
      stage.index = (stage.index + 1) % stage.items.length;
      stage.elapsed = 0;
      stage.exitSplash = false;
      stage.entrySplash = false;
      stage.particles = [];
      stage.rings = [];
      updateInfo(stage);
      preload(stage);
    }
  }

  function tick(time) {
    frameRequest = 0;
    const stage = activeStage();
    const dialog = $("#species-dialog");
    if (mode !== "dynamic" || !stage || paused || document.hidden || (dialog && dialog.open)) {
      previousTime = 0;
      return;
    }
    if (!previousTime) previousTime = time;
    const dt = Math.min(0.04, Math.max(0, (time - previousTime) / 1000));
    previousTime = time;
    updateStage(stage, dt);
    drawStage(stage, time);
    ensureLoop();
  }

  function ensureLoop() {
    if (!frameRequest && mode === "dynamic" && activeStage() && !paused && !document.hidden) {
      frameRequest = requestAnimationFrame(tick);
    }
  }

  function canvasPoint(stage, event) {
    const rect = stage.canvas.getBoundingClientRect();
    return { x: event.clientX - rect.left, y: event.clientY - rect.top };
  }

  function hitTest(stage, x, y) {
    const hit = stage.hit;
    if (!hit || hit.alpha < 0.15 || y > stage.height * 0.675 + 8) return false;
    const dx = x - hit.x;
    const dy = y - hit.y;
    const cos = Math.cos(-hit.angle);
    const sin = Math.sin(-hit.angle);
    const localX = dx * cos - dy * sin;
    const localY = dx * sin + dy * cos;
    return Math.abs(localX) <= hit.width * 0.54 && Math.abs(localY) <= hit.height * 0.60;
  }

  function refreshVisibleStage() {
    previousTime = 0;
    const stage = activeStage();
    if (stage && mode === "dynamic") {
      resizeStage(stage);
      preload(stage);
      drawStage(stage);
    }
    ensureLoop();
  }

  function initializeMotion() {
    Object.keys(HALLS).forEach((hall) => {
      buildSwitch(hall);
      buildStage(hall);
    });
    try {
      const saved = localStorage.getItem("hct-hall-view");
      if (saved === "dynamic") mode = "dynamic";
    } catch (_) { /* 默认静态展厅。 */ }
    updateSwitches();

    document.addEventListener("click", (event) => {
      const modeButton = event.target.closest("[data-motion-mode]");
      if (modeButton) setMode(modeButton.dataset.motionMode);
      const pauseButton = event.target.closest("[data-motion-pause]");
      if (pauseButton) {
        paused = !paused;
        stages.forEach(updateInfo);
        if (paused && frameRequest) {
          cancelAnimationFrame(frameRequest);
          frameRequest = 0;
        } else ensureLoop();
      }
      if (event.target.closest("[data-page]")) setTimeout(refreshVisibleStage, 0);
    });
    window.addEventListener("popstate", () => setTimeout(refreshVisibleStage, 0));
    document.addEventListener("visibilitychange", () => {
      previousTime = 0;
      if (document.hidden && frameRequest) {
        cancelAnimationFrame(frameRequest);
        frameRequest = 0;
      } else ensureLoop();
    });
    const dialog = $("#species-dialog");
    if (dialog) {
      dialog.addEventListener("close", refreshVisibleStage);
      dialog.addEventListener("cancel", () => setTimeout(refreshVisibleStage, 0));
    }
    new MutationObserver(() => {
      stages.forEach(updateInfo);
      $$('[data-motion-mode]').forEach((button) => {
        button.textContent = t(button.dataset.motionMode === "static" ? "motionStatic" : "motionDynamic");
        button.parentElement.setAttribute("aria-label", t("motionModeLabel"));
      });
      const stage = activeStage();
      if (stage) drawStage(stage);
    }).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
    if (mode === "dynamic") setTimeout(refreshVisibleStage, 0);
  }

  initializeMotion();
})();
