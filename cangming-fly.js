/* 循海图，入沧溟 —— 卫星鸟瞰式 3D 推进选海域场景
   依赖 vendor/three.min.js 与页面上由 dynamic-fishing.js 生成的 #df-fly-canvas / #df-sea-grid */
(() => {
  "use strict";

  const MAP_W = 100;
  const MAP_H = MAP_W * 1242 / 1904;
  const DURATION = 6200;

  // 海域中心（对应海岸线地图的百分比坐标）
  const SPOTS = {
    bohai: { x: 40.4, y: 15.0, ox: -74, oy: -26 },
    huanghai: { x: 46.5, y: 20.0, ox: 86, oy: -44 },
    donghai: { x: 48.5, y: 30.5, ox: 96, oy: 46 },
    nanhai: { x: 35.5, y: 52.0, ox: 54, oy: 58 }
  };

  const state = {
    built: false,
    failed: false,
    running: false,
    wasHidden: true,
    cards: [],
    startTime: 0,
    progress: 0,
    landed: false,
    w: 0,
    h: 0
  };

  let renderer = null;
  let scene = null;
  let camera = null;
  let canvas = null;
  let plane = null;
  let grid = null;
  let parallax = { x: 0, y: 0, tx: 0, ty: 0 };

  const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  const clamp01 = (v) => Math.max(0, Math.min(1, v));
  const toWorld = (spot) => new THREE.Vector3(
    (spot.x / 100 - 0.5) * MAP_W,
    0,
    (spot.y / 100 - 0.5) * MAP_H
  );

  function starTexture() {
    const c = document.createElement("canvas");
    c.width = c.height = 128;
    const ctx = c.getContext("2d");
    const g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
    g.addColorStop(0, "rgba(255,255,255,1)");
    g.addColorStop(0.35, "rgba(214,238,255,.55)");
    g.addColorStop(1, "rgba(214,238,255,0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 128, 128);
    const tex = new THREE.CanvasTexture(c);
    tex.needsUpdate = true;
    return tex;
  }

  function buildGlowSprite() {
    const c = document.createElement("canvas");
    c.width = c.height = 256;
    const ctx = c.getContext("2d");
    const g = ctx.createRadialGradient(128, 128, 0, 128, 128, 128);
    g.addColorStop(0, "rgba(255,236,196,.95)");
    g.addColorStop(0.25, "rgba(255,214,140,.34)");
    g.addColorStop(1, "rgba(255,190,110,0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 256, 256);
    const tex = new THREE.CanvasTexture(c);
    const sprite = new THREE.Sprite(new THREE.SpriteMaterial({
      map: tex, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending
    }));
    sprite.scale.set(120, 120, 1);
    sprite.position.set(-95, 46, -110);
    return sprite;
  }

  function build() {
    if (state.built) return true;
    if (state.failed) return false;
    canvas = document.getElementById("df-fly-canvas");
    if (!canvas || !window.THREE) return false;
    const rect = canvas.getBoundingClientRect();
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false, powerPreference: "high-performance" });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(Math.max(1, rect.width), Math.max(1, rect.height), false);
    renderer.setClearColor(0x030a12, 1);

    scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x04121c, 0.0016);

    camera = new THREE.PerspectiveCamera(40, rect.width / Math.max(1, rect.height), 0.5, 3000);

    // 星野
    const starGeo = new THREE.BufferGeometry();
    const count = 1800;
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 900 + Math.random() * 500;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = Math.abs(r * Math.cos(phi)) * 0.55 + 60;
      pos[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
    }
    starGeo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    scene.add(new THREE.Points(starGeo, new THREE.PointsMaterial({
      size: 3.4, map: starTexture(), transparent: true, depthWrite: false,
      blending: THREE.AdditiveBlending, color: 0xbfe2ff, sizeAttenuation: true
    })));

    // 海图：优先用内嵌 data URI（保证 file:// 与各类静态托管都能出图）
    const texUrl = window.CANGMING_MAP || (encodeURI("cangming/map-satellite.jpg") + "?v=2");
    const loader = new THREE.TextureLoader();
    const tex = loader.load(texUrl);
    if ("colorSpace" in tex && THREE.SRGBColorSpace) tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = renderer.capabilities.getMaxAnisotropy();
    const geo = new THREE.PlaneGeometry(MAP_W, MAP_H, 1, 1);
    plane = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: tex, transparent: false }));
    plane.rotation.x = -Math.PI / 2;
    plane.position.y = 0;
    scene.add(plane);

    // 海面雾光
    const haze = new THREE.Mesh(
      new THREE.PlaneGeometry(MAP_W * 1.6, MAP_H * 1.6),
      new THREE.MeshBasicMaterial({
        color: 0x0b2c3c, transparent: true, opacity: 0.22, depthWrite: false
      })
    );
    haze.rotation.x = -Math.PI / 2;
    haze.position.y = -0.4;
    scene.add(haze);

    scene.add(buildGlowSprite());

    state.built = true;
    return true;
  }

  function resize() {
    if (!renderer || !canvas) return;
    const rect = canvas.getBoundingClientRect();
    if (rect.width < 2 || rect.height < 2) return;
    if (Math.abs(rect.width - state.w) < 0.5 && Math.abs(rect.height - state.h) < 0.5) return;
    state.w = rect.width;
    state.h = rect.height;
    renderer.setSize(rect.width, rect.height, false);
    camera.aspect = rect.width / rect.height;
    camera.updateProjectionMatrix();
  }

  function cameraAt(p) {
    // 起点：太空外俯冲；终点：悬停于东中国海上空
    const from = new THREE.Vector3(-10, 128, 168);
    const to = new THREE.Vector3(-2, 40, 46);
    const mix = easeInOut(p);
    const pos = from.clone().lerp(to, mix);
    // 弧线：中段抬高
    pos.y += Math.sin(Math.PI * mix) * 26;
    pos.x += Math.sin(Math.PI * mix) * 12;
    const lookFrom = new THREE.Vector3(0, 0, 6);
    const lookTo = toWorld(SPOTS.donghai).setY(2);
    const look = lookFrom.clone().lerp(lookTo, easeInOut(clamp01(p * 1.1)));
    pos.x += parallax.x * 6;
    pos.y += parallax.y * 4;
    camera.position.copy(pos);
    camera.lookAt(look);
  }

  function placeCards() {
    if (!camera || !canvas) return;
    const rect = canvas.getBoundingClientRect();
    const fade = clamp01((state.progress - 0.55) / 0.3);
    state.cards.forEach(({ el, world, ox, oy }) => {
      const v = world.clone().project(camera);
      const onScreen = v.z < 1 && Math.abs(v.x) < 1.2 && Math.abs(v.y) < 1.2;
      const k = rect.width < 720 ? 0.5 : 1;
      const hw = rect.width < 720 ? 72 : 84;
      const x = Math.max(hw, Math.min(rect.width - hw, (v.x * 0.5 + 0.5) * rect.width + ox * k));
      const y = Math.max(76, Math.min(rect.height - 58, (-v.y * 0.5 + 0.5) * rect.height + oy * k));
      el.style.left = `${x.toFixed(1)}px`;
      el.style.top = `${y.toFixed(1)}px`;
      el.style.opacity = onScreen ? (fade * 0.98).toFixed(3) : "0";
      el.style.pointerEvents = fade > 0.6 && onScreen ? "auto" : "none";
      el.style.zIndex = String(4 + Math.round(200 - v.z * 60));
    });
  }

  function tick(now) {
    if (!state.running) return;
    const el = document.getElementById("df-launch");
    const visible = !!el && !el.hidden;
    if (!visible) {
      state.wasHidden = true;
      requestAnimationFrame(tick);
      return;
    }
    // 只在“由隐藏变为可见”时重新开始推进，避免界面刷新把动画反复归零
    if (state.wasHidden) {
      state.wasHidden = false;
      state.startTime = 0;
      state.progress = 0;
      state.landed = false;
      el.classList.remove("is-landed");
    }
    if (!state.startTime) state.startTime = now;
    // 容器尺寸可能在上一次渲染后才确定，逐帧校正
    const box = canvas.getBoundingClientRect();
    if (box.width > 2 && (Math.abs(box.width - state.w) > 0.5 || Math.abs(box.height - state.h) > 0.5)) resize();
    if (box.width < 2) { requestAnimationFrame(tick); return; }
    const p = clamp01((now - state.startTime) / DURATION);
    state.progress = p;
    cameraAt(p);
    parallax.x += (parallax.tx - parallax.x) * 0.06;
    parallax.y += (parallax.ty - parallax.y) * 0.06;
    renderer.render(scene, camera);
    placeCards();
    if (p >= 1 && !state.landed) {
      state.landed = true;
      el.classList.add("is-landed");
    }
    requestAnimationFrame(tick);
  }

  function bindPointer() {
    if (!canvas || canvas.dataset.bound) return;
    canvas.dataset.bound = "1";
    canvas.addEventListener("pointermove", (event) => {
      const rect = canvas.getBoundingClientRect();
      parallax.tx = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
      parallax.ty = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
    });
    canvas.addEventListener("pointerleave", () => { parallax.tx = 0; parallax.ty = 0; });
  }

  function refresh() {
    const el = document.getElementById("df-launch");
    if (!el) return;
    let ok = false;
    try {
      ok = build();
    } catch (err) {
      state.failed = true;
      ok = false;
    }
    if (!ok) {
      if (state.failed) el.classList.add("df-fly-fallback");
      return;
    }
    grid = document.getElementById("df-sea-grid");
    if (!grid) return;
    const cards = [...grid.querySelectorAll(".df-sea-card")];
    state.cards = cards.map((card, index) => {
      card.dataset.flyIndex = String(index);
      const key = card.dataset.seaKey || "";
      const spot = SPOTS[key] || null;
      return spot ? { el: card, world: toWorld(spot).setY(1.2), ox: spot.ox || 0, oy: spot.oy || 0 } : null;
    }).filter(Boolean);
    bindPointer();
    resize();
    if (!state.running) {
      state.running = true;
      state.wasHidden = true;
      requestAnimationFrame(tick);
    }
  }

  window.addEventListener("resize", resize);
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) resize();
  });

  window.CangmingFly = { refresh, resize };
})();
