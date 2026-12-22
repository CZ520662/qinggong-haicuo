(() => {
  "use strict";

  const root = document.getElementById("dynamic-game-root");
  const pagePanel = root?.closest('[data-page-panel="fish"]');
  if (!root || !pagePanel) return;

  /* 钓具以矢量技术图示呈现：不引入第三方图片，避免授权与体积问题 */
  const BAIT_ART = [
    "<path d=\"M7 29c7-13 11 9 18-3s9 8 17-5\"/><path d=\"M7 29h-3\"/>",
    "<path d=\"M10 27c5-9 12-11 20-8\"/><path d=\"M30 19c5-1 7 3 5 6l-8 4-9-2c2-5 6-8 12-8z\"/><path d=\"M14 30l-6 5\"/><path d=\"M36 21l7-4\"/>",
    "<path d=\"M32 12c9 3 14 8 14 12l-6 8-16-1-6-9c4-6 8-9 14-10z\"/><path d=\"M32 12v19\"/><path d=\"M26 15l-7-3\"/><path d=\"M38 15l7-3\"/>",
    "<path d=\"M9 25c6-8 12-10 19-9\"/><path d=\"M28 16c6 0 9 4 8 7l-7 5-9-2c1-5 4-9 8-10z\"/><path d=\"M11 26l-7 0 4 4\"/><path d=\"M36 18l9-7\"/><path d=\"M40 22l9 3\"/>",
    "<path d=\"M8 22c7-8 16-9 25-4 5 3 9 1 13-2-2 8-8 12-16 12-8 0-16-2-22-6z\"/><path d=\"M29 18l4-5\"/><circle cx=\"18\" cy=\"20\" r=\"1.4\"/>",
    "<path d=\"M22 14h16l6 8-6 8H22l-5-8z\"/><path d=\"M22 14v16\"/><path d=\"M38 14v16\"/><path d=\"M32 18v8\"/>"
  ];

  function baitGlyph(index) {
    return `<svg class="df-glyph" viewBox="0 0 64 40" aria-hidden="true">${BAIT_ART[index] || BAIT_ART[0]}</svg>`;
  }

  function rodGlyph(index) {
    const tipX = 38 + index * 4;
    const tipY = 4 + index * 1.6;
    const rings = [0, 1, 2].map((step) => {
      const t = 0.3 + step * 0.24;
      const cx = 10 + (tipX - 10) * t;
      const cy = 32 - (32 - tipY) * t;
      return `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="1.7"/>`;
    }).join("");
    const reelSize = index === 1 ? 3.4 : 4.2 + index * 0.3;
    return `<svg class="df-glyph${index >= 4 ? " is-thick" : ""}${index === 1 ? " is-light" : ""}" viewBox="0 0 64 40" aria-hidden="true"><path d="M10 32Q${(10 + tipX) / 2} ${22 - index * 1.2} ${tipX} ${tipY}"/>${rings}<circle class="df-glyph-reel" cx="13" cy="${31 + reelSize * 0.4}" r="${reelSize}"/><path d="M6 33h5"/><path d="M10 32l3-1.4"/></svg>`;
  }

  const SEA_ART = [
    { sky: "#a8cfd6", sea: "#2c6673" },
    { sky: "#b3c3cc", sea: "#33525c" },
    { sky: "#adc4d6", sea: "#2a5464" },
    { sky: "#b7dcd8", sea: "#1d6a67" }
  ];

  const STAGE_SETS = {
    steady: [{ label: "匀速收杆", duration: 20, min: 10, max: 20, need: 5, hint: "20秒内连续5秒保持10–20N" }],
    fast: [{ label: "快速收杆", duration: 10, min: 30, max: 60, need: 3, hint: "10秒内连续3秒保持30–60N" }],
    power: [{ label: "暴力扬杆", duration: 8, min: 40, max: 60, need: 1, hint: "8秒内至少1秒达到40–60N" }],
    twice: [
      { label: "第一组 · 快速收杆", duration: 5, min: 30, max: 60, need: 2, hint: "本环节连续2秒30–60N" },
      { label: "第一组 · 短暂放杆", duration: 5, min: 10, max: 20, need: 3, hint: "本环节连续3秒10–20N" },
      { label: "第二组 · 快速收杆", duration: 5, min: 30, max: 60, need: 2, hint: "本环节连续2秒30–60N" },
      { label: "第二组 · 短暂放杆", duration: 5, min: 10, max: 20, need: 3, hint: "本环节连续3秒10–20N" }
    ],
    thrice: [
      { label: "第一组 · 快速收杆", duration: 5, min: 40, max: 60, need: 1, hint: "本环节至少1秒40–60N" },
      { label: "第一组 · 短暂放杆", duration: 5, min: 10, max: 20, need: 3, hint: "本环节连续3秒10–20N" },
      { label: "第二组 · 快速收杆", duration: 5, min: 40, max: 60, need: 1, hint: "本环节至少1秒40–60N" },
      { label: "第二组 · 短暂放杆", duration: 5, min: 10, max: 20, need: 3, hint: "本环节连续3秒10–20N" },
      { label: "第三组 · 快速收杆", duration: 5, min: 40, max: 60, need: 1, hint: "本环节至少1秒40–60N" },
      { label: "第三组 · 短暂放杆", duration: 5, min: 10, max: 20, need: 3, hint: "本环节连续3秒10–20N" }
    ]
  };

  const SEA_FISH = [
  [
    {
      id: 36, name: "鲽形目", temp: [15, 22], depth: [30, 50], rod: "2.2m海竿", baits: ["沙蚕", "虾米", "瑶柱"],
      capture: "上钩后10秒内，连续3秒保持每秒30–60N，即可捕获。",
      stages: [{ label: "快速收杆", duration: 10, min: 30, max: 60, need: 3, hint: "10秒内连续3秒保持30–60N" }]
    },
    {
      id: 7, name: "河豚", temp: [16, 24], depth: [8, 15], rod: "3m手竿", baits: ["沙蚕"],
      capture: "上钩后20秒内，连续5秒保持每秒10–20N，即可捕获。",
      stages: [{ label: "匀速收杆", duration: 20, min: 10, max: 20, need: 5, hint: "20秒内连续5秒保持10–20N" }]
    },
    {
      id: 39, name: "蓝点马鲛", temp: [25, 30], depth: [20, 30], rod: "2.2m海竿", baits: ["基围虾", "鲻鱼"],
      capture: "快速收杆与短暂放杆交替两组：每节前5秒内连续2秒30–60N，后5秒内连续3秒10–20N；任一环节未达标即脱钩。",
      stages: [
        { label: "第一组 · 快速收杆", duration: 5, min: 30, max: 60, need: 2, hint: "本环节连续2秒30–60N" },
        { label: "第一组 · 短暂放杆", duration: 5, min: 10, max: 20, need: 3, hint: "本环节连续3秒10–20N" },
        { label: "第二组 · 快速收杆", duration: 5, min: 30, max: 60, need: 2, hint: "本环节连续2秒30–60N" },
        { label: "第二组 · 短暂放杆", duration: 5, min: 10, max: 20, need: 3, hint: "本环节连续3秒10–20N" }
      ]
    },
    {
      id: 32, name: "小黄鱼", temp: [10, 26], depth: [10, 25], rod: "2.5m甩杆", baits: ["沙蚕", "瑶柱"],
      capture: "上钩后8秒内，至少1秒达到每秒40–60N，否则脱钩。",
      stages: [{ label: "暴力甩杆", duration: 8, min: 40, max: 60, need: 1, hint: "8秒内至少1秒达到40–60N" }]
    },
    {
      id: 18, name: "鲳鱼", temp: [12, 23], depth: [25, 35], rod: "2.2m海竿", baits: ["虾米", "瑶柱", "鲻鱼"],
      capture: "上钩后5秒内，至少1秒达到每秒40–60N，否则脱钩。",
      stages: [{ label: "暴力扬杆", duration: 5, min: 40, max: 60, need: 1, hint: "5秒内至少1秒达到40–60N" }]
    },
    {
      id: 31, name: "松江鲈", temp: [15, 25], depth: [15, 30], rod: "2.2m海竿", baits: ["沙蚕", "虾米"],
      capture: "快速收杆与短暂放杆交替三组：每节前5秒内至少1秒40–60N，后5秒内连续3秒10–20N；任一环节未达标即脱钩。",
      stages: [
        { label: "第一组 · 快速收杆", duration: 5, min: 40, max: 60, need: 1, hint: "本环节至少1秒40–60N" },
        { label: "第一组 · 短暂放杆", duration: 5, min: 10, max: 20, need: 3, hint: "本环节连续3秒10–20N" },
        { label: "第二组 · 快速收杆", duration: 5, min: 40, max: 60, need: 1, hint: "本环节至少1秒40–60N" },
        { label: "第二组 · 短暂放杆", duration: 5, min: 10, max: 20, need: 3, hint: "本环节连续3秒10–20N" },
        { label: "第三组 · 快速收杆", duration: 5, min: 40, max: 60, need: 1, hint: "本环节至少1秒40–60N" },
        { label: "第三组 · 短暂放杆", duration: 5, min: 10, max: 20, need: 3, hint: "本环节连续3秒10–20N" }
      ]
    }],
  [
    {
      id: 72, name: "蛸", temp: [12, 17], depth: [30, 50], rod: "3m甩杆", baits: ["虾米", "瑶柱"],
      capture: "先跳杆5秒保持每秒0–10N，再扫杆5秒内连续2秒40–60N；任一环节未达标即脱钩。",
      stages: [
        { label: "跳杆", duration: 5, min: 0, max: 10, need: 5, hint: "连续5秒保持0–10N" },
        { label: "扫杆", duration: 5, min: 40, max: 60, need: 2, hint: "连续2秒40–60N" }
      ]
    },
    {
      id: 75, name: "日本无针乌贼", temp: [15, 25], depth: [20, 40], rod: "3m手竿", baits: ["鲻鱼", "虾米"],
      capture: "上钩后15秒内，连续5秒保持每秒10–20N，即可捕获。",
      stages: [{ label: "匀速收杆", duration: 15, min: 10, max: 20, need: 5, hint: "15秒内连续5秒保持10–20N" }]
    },
    {
      id: 14, name: "横带髭鲷", temp: [20, 30], depth: [55, 100], rod: "5m矶竿", baits: ["虾米", "瑶柱"],
      capture: "快速收杆与短暂放杆交替三组：每节前5秒连续3秒30–60N，后5秒连续3秒10–20N；未达标即脱钩。",
      stages: [
        { label: "第一组 · 快速收杆", duration: 5, min: 30, max: 60, need: 3, hint: "本环节连续3秒30–60N" },
        { label: "第一组 · 短暂放杆", duration: 5, min: 10, max: 20, need: 3, hint: "本环节连续3秒10–20N" },
        { label: "第二组 · 快速收杆", duration: 5, min: 30, max: 60, need: 3, hint: "本环节连续3秒30–60N" },
        { label: "第二组 · 短暂放杆", duration: 5, min: 10, max: 20, need: 3, hint: "本环节连续3秒10–20N" },
        { label: "第三组 · 快速收杆", duration: 5, min: 30, max: 60, need: 3, hint: "本环节连续3秒30–60N" },
        { label: "第三组 · 短暂放杆", duration: 5, min: 10, max: 20, need: 3, hint: "本环节连续3秒10–20N" }
      ]
    },
    {
      id: 6, name: "鲻鱼", temp: [18, 25], depth: [15, 20], rod: "5m矶竿", baits: ["沙蚕"],
      capture: "上钩后5秒内连续2秒保持每秒30–60N，否则脱钩。",
      stages: [{ label: "扬杆", duration: 5, min: 30, max: 60, need: 2, hint: "5秒内连续2秒30–60N" }]
    },
    {
      id: 46, name: "带鱼", temp: [15, 20], depth: [60, 100], rod: "2.2m海竿", baits: ["鲻鱼", "瑶柱"],
      capture: "缓慢收杆10秒内连续5秒不超过10N，随后5秒内1秒达到30N以上；未达标即脱钩。",
      stages: [
        { label: "缓慢收杆", duration: 10, min: 0, max: 10, need: 5, hint: "10秒内连续5秒不超过10N" },
        { label: "扬杆", duration: 5, min: 30, max: 70, need: 1, hint: "5秒内至少1秒达到30N以上" }
      ]
    },
    {
      id: 61, name: "锯鲨", temp: [18, 26], depth: [20, 50], rod: "5m强化矶竿", baits: ["金枪鱼块"],
      capture: "快速收杆10秒内连续5秒30–60N，短暂放杆10秒内连续5秒10–30N，交替两组。",
      stages: [
        { label: "第一组 · 快速收杆", duration: 10, min: 30, max: 60, need: 5, hint: "本环节连续5秒30–60N" },
        { label: "第一组 · 短暂放杆", duration: 10, min: 10, max: 30, need: 5, hint: "本环节连续5秒10–30N" },
        { label: "第二组 · 快速收杆", duration: 10, min: 30, max: 60, need: 5, hint: "本环节连续5秒30–60N" },
        { label: "第二组 · 短暂放杆", duration: 10, min: 10, max: 30, need: 5, hint: "本环节连续5秒10–30N" }
      ]
    }
  ],
  [
    {
      id: 10, name: "飞鱼", temp: [20, 28], depth: [8, 12], rod: "2.2m海竿", baits: ["虾米"],
      capture: "上钩后3秒内至少1秒达到每秒30–40N，否则脱钩。",
      stages: [{ label: "扬杆刺鱼", duration: 3, min: 30, max: 40, need: 1, hint: "3秒内至少1秒30–40N" }]
    },
    {
      id: 57, name: "花尾燕魟", temp: [18, 26], depth: [30, 50], rod: "2.2m海竿", baits: ["虾米", "瑶柱"],
      capture: "上钩后5秒内至少1秒40–60N，随后5秒内连续3秒60N以上；未达标即脱钩。",
      stages: [
        { label: "快速收杆", duration: 5, min: 40, max: 60, need: 1, hint: "5秒内至少1秒40–60N" },
        { label: "绷线遛鱼", duration: 5, min: 60, max: 70, need: 3, hint: "连续3秒60N以上" }
      ]
    },
    {
      id: 43, name: "龙头鱼", temp: [14, 26], depth: [50, 70], rod: "3m手竿", baits: ["沙蚕", "虾米"],
      capture: "上钩后5秒内连续2秒保持每秒30–40N，否则脱钩。",
      stages: [{ label: "扬杆刺鱼", duration: 5, min: 30, max: 40, need: 2, hint: "5秒内连续2秒30–40N" }]
    },
    {
      id: 15, name: "凤尾鱼", temp: [18, 25], depth: [15, 20], rod: "3m手竿", baits: ["沙蚕"],
      capture: "上钩后10秒内每秒保持10–20N，否则脱钩。",
      stages: [{ label: "跳杆", duration: 10, min: 10, max: 20, need: 10, hint: "连续10秒每秒10–20N" }]
    },
    {
      id: 35, name: "鲥鱼", temp: [11, 15], depth: [10, 20], rod: "2.2m海竿", baits: ["沙蚕"],
      capture: "快速收杆与短暂放杆交替三组：每节前5秒至少1秒40–60N，后5秒连续3秒10–20N；未达标即脱钩。",
      stages: STAGE_SETS.thrice
    },
    {
      id: 22, name: "海鲶", temp: [18, 26], depth: [15, 30], rod: "3m手竿", baits: ["沙蚕"],
      capture: "缓慢收杆10秒内连续5秒不超过10N，随后5秒内连续2秒达到30N以上；未达标即脱钩。",
      stages: [
        { label: "缓慢收杆", duration: 10, min: 0, max: 10, need: 5, hint: "10秒内连续5秒不超过10N" },
        { label: "扬杆", duration: 5, min: 30, max: 70, need: 2, hint: "5秒内连续2秒达到30N以上" }
      ]
    }
  ],
  [
    {
      id: 25, name: "箱鲀", temp: [10, 20], depth: [30, 40], rod: "3m甩杆", baits: ["沙蚕", "虾米"],
      capture: "上钩后10秒内至少1秒达到每秒40–60N，否则脱钩。",
      stages: [{ label: "暴力甩杆", duration: 10, min: 40, max: 60, need: 1, hint: "10秒内至少1秒40–60N" }]
    },
    {
      id: 52, name: "长海鳝", temp: [20, 28], depth: [20, 50], rod: "5m矶竿", baits: ["鲻鱼", "金枪鱼块"],
      capture: "上钩后5秒内至少1秒40–60N，随后5秒内连续4秒60N以上；未达标即脱钩。",
      stages: [
        { label: "快速收杆", duration: 5, min: 40, max: 60, need: 1, hint: "5秒内至少1秒40–60N" },
        { label: "绷线遛鱼", duration: 5, min: 60, max: 70, need: 4, hint: "连续4秒60N以上" }
      ]
    },
    {
      id: 16, name: "石斑鱼", temp: [22, 28], depth: [10, 30], rod: "5m矶竿", baits: ["鲻鱼"],
      capture: "上钩后5秒内连续2秒40–60N，随后10秒内连续7秒60N以上；未达标即脱钩。",
      stages: [
        { label: "快速收杆", duration: 5, min: 40, max: 60, need: 2, hint: "5秒内连续2秒40–60N" },
        { label: "绷线遛鱼", duration: 10, min: 60, max: 70, need: 7, hint: "连续7秒60N以上" }
      ]
    },
    {
      id: 20, name: "斑带拟羊鱼", temp: [15, 28], depth: [15, 30], rod: "3m手竿", baits: ["沙蚕", "虾米"],
      capture: "快速收杆与短暂放杆交替两组：每节前5秒连续3秒30–60N，后5秒连续3秒10–20N；未达标即脱钩。",
      stages: [
        { label: "第一组 · 快速收杆", duration: 5, min: 30, max: 60, need: 3, hint: "本环节连续3秒30–60N" },
        { label: "第一组 · 短暂放杆", duration: 5, min: 10, max: 20, need: 3, hint: "本环节连续3秒10–20N" },
        { label: "第二组 · 快速收杆", duration: 5, min: 30, max: 60, need: 3, hint: "本环节连续3秒30–60N" },
        { label: "第二组 · 短暂放杆", duration: 5, min: 10, max: 20, need: 3, hint: "本环节连续3秒10–20N" }
      ]
    },
    {
      id: 13, name: "乌塘鳢", temp: [16, 30], depth: [15, 20], rod: "3m手竿", baits: ["鲻鱼", "瑶柱"],
      capture: "上钩后5秒内连续2秒达到每秒40–60N，否则脱钩。",
      stages: [{ label: "暴力扬杆", duration: 5, min: 40, max: 60, need: 2, hint: "5秒内连续2秒40–60N" }]
    },
    {
      id: 64, name: "虎鲨", temp: [18, 26], depth: [30, 50], rod: "5m强化矶竿", baits: ["金枪鱼块"],
      capture: "快速收杆10秒连续5秒30–60N、短暂放杆10秒连续5秒10–30N、绷线遛鱼10秒连续7秒60N以上，交替两组。",
      stages: [
        { label: "第一组 · 快速收杆", duration: 10, min: 30, max: 60, need: 5, hint: "本环节连续5秒30–60N" },
        { label: "第一组 · 短暂放杆", duration: 10, min: 10, max: 30, need: 5, hint: "本环节连续5秒10–30N" },
        { label: "第一组 · 绷线遛鱼", duration: 10, min: 60, max: 70, need: 7, hint: "本环节连续7秒60N以上" },
        { label: "第二组 · 快速收杆", duration: 10, min: 30, max: 60, need: 5, hint: "本环节连续5秒30–60N" },
        { label: "第二组 · 短暂放杆", duration: 10, min: 10, max: 30, need: 5, hint: "本环节连续5秒10–30N" },
        { label: "第二组 · 绷线遛鱼", duration: 10, min: 60, max: 70, need: 7, hint: "本环节连续7秒60N以上" }
      ]
    }
  ]
  ];
  let FISH = SEA_FISH[0];

  const SEAS = [
    {
      key: "huanghai", code: "HUANGHAI", name: "黄海", en: "YELLOW SEA", sky: "#9fd0ec", sea: "#1d6f9c", wind: "南风", windFrom: "南", level: 3,
      depthSpan: 100, depthStart: 0, tempMin: 8, tempMax: 30, startX: 12, startY: 15, wave: 1.05,
      nightSky: 0x071a30, daySky: 0x93cbe8, seaNight: 0x0d3450, seaDay: 0x236f9b, fog: 0.0036,
      weather: "clear", cloud: 0.22, cloudColor: 0xffffff, rain: 0, lightning: 0, sunHigh: true,
      photo: "fishing/sea-huanghai.jpg", credit: "Joselodos / Wikimedia Commons / CC0",
      waveText: "海面起小浪，帆船轻微起伏"
    },
    {
      key: "bohai", code: "BOHAI", name: "渤海", en: "BOHAI SEA", sky: "#b9c6c8", sea: "#4b7a72", wind: "东南风", windFrom: "东南", level: 4,
      depthSpan: 100, depthStart: 0, tempMin: 4, tempMax: 24, startX: 6, startY: 15, wave: 0.78,
      nightSky: 0x101c20, daySky: 0xb2bfc2, seaNight: 0x123c3a, seaDay: 0x467a70, fog: 0.019,
      weather: "mist", cloud: 0.82, cloudColor: 0xd6dcdc, rain: 0, lightning: 0, sunHigh: false,
      photo: "fishing/sea-bohai.jpg", credit: "rheins / Wikimedia Commons / CC BY 3.0",
      waveText: "近岸浅水起中浪，海色偏青"
    },
    {
      key: "donghai", code: "DONGHAI", name: "东海", en: "EAST CHINA SEA", sky: "#526478", sea: "#173b55", wind: "西南风", windFrom: "西南", level: 5,
      depthSpan: 120, depthStart: 0, tempMin: 12, tempMax: 30, startX: 10, startY: 15, wave: 2.6,
      nightSky: 0x03080f, daySky: 0x546b80, seaNight: 0x061626, seaDay: 0x1b4763, fog: 0.014,
      weather: "storm", cloud: 0.95, cloudColor: 0x8794a2, rain: 1, lightning: 1, sunHigh: false,
      photo: "fishing/sea-donghai.jpg", credit: "Marianne Johnsen / Wikimedia Commons / CC BY-SA 4.0",
      waveText: "外海涌浪明显，帆船起伏较大"
    },
    {
      key: "nanhai", code: "NANHAI", name: "南海", en: "SOUTH CHINA SEA", sky: "#9ecfe8", sea: "#13507d", wind: "西风", windFrom: "西", level: 6,
      depthSpan: 160, depthStart: 0, tempMin: 10, tempMax: 31, startX: 8, startY: 15, wave: 2.1,
      nightSky: 0x041528, daySky: 0x9acbe6, seaNight: 0x072a44, seaDay: 0x15507e, fog: 0.0048,
      weather: "windy", cloud: 0.6, cloudColor: 0xffffff, rain: 0, lightning: 0, sunHigh: false,
      photo: "fishing/sea-nanhai.jpg", credit: "Vyacheslav Argenberg / Wikimedia Commons / CC BY 4.0",
      waveText: "热带海域长浪连绵，海色青碧"
    }
  ];

  const BAITS = ["沙蚕", "虾米", "瑶柱", "基围虾", "鲻鱼", "金枪鱼块"];
  const RODS = ["2.2m海竿", "3m手竿", "2.5m甩杆", "3m甩杆", "5m矶竿", "5m强化矶竿"];
  const BAIT_NOTES = [
    "潮间带沙泥中的多毛类，蠕动鲜活，是海钓最常用的万能饵。",
    "晒干的小型虾类，腥味集中，适合小型底栖鱼类。",
    "干贝，即扇贝闭壳肌干制品，耐泡附钩牢，适合远投钓底。",
    "刀额新对虾，壳薄肉厚、活性好，适合鲈、鲷与鲅类。",
    "鲻鱼切块，油脂丰厚、腥味重，常用于马鲛、海鲈等掠食鱼类。",
    "金枪鱼背肉切块，血色深、诱鱼强，适合大型掠食性鱼类。"
  ];
  const ROD_NOTES = [
    "2.2米海钓抛竿，配纺车轮，导环由粗到细，适合远投底钓。",
    "3米手竿，无轮短线组，竿身轻细，适合近岸浅水。",
    "2.5米轻型甩杆，弹性集中，适合近投与中小型鱼。",
    "3米甩杆，投距更远，竿稍敏感，适合沙岸与礁边。",
    "5米矶钓竿，长竿短线、导环密集，适合礁石与防波堤。",
    "5米强化矶竿，加厚竿壁与金属箍，用于大鱼与强流。"
  ];
  const TOOLS = [
    ["water", "水温"], ["direction", "方向"], ["wind", "风级风向"],
    ["time", "时间"], ["depth", "船行驶深度"], ["map", "全景地图"],
    ["log", "垂钓日志"], ["bait", "饵料"], ["rod", "钓竿"], ["radar", "雷达"]
  ];
  const $ = (selector, parent = root) => parent.querySelector(selector);
  const $$ = (selector, parent = root) => [...parent.querySelectorAll(selector)];

  const LANGS = ["zh", "en", "de", "ja", "fr", "ru"];
  function detectLang() {
    try {
      const saved = localStorage.getItem("hct-language");
      if (LANGS.includes(saved)) return saved;
    } catch (_) { /* 本地存储可能被禁用 */ }
    const attr = String(document.documentElement.lang || "zh").slice(0, 2).toLowerCase();
    return LANGS.includes(attr) ? attr : "zh";
  }
  let lang = detectLang();
  function t(text, params) {
    const value = window.DF_I18N?.[lang]?.[text] || text;
    return params ? value.replace(/\{(\w+)\}/g, (match, key) => (params[key] ?? match)) : value;
  }
  const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
  const currentTarget = () => FISH[state.caught.length] || null;
  const currentSea = () => SEAS[state.sea];
  const seaDone = (index) => state.caughtBySea[index].length === SEA_FISH[index].length;
  const seaUnlocked = (index) => index === 0 || seaDone(index - 1);
  const SPECIES_FIELDS = { en: "english", de: "german", ja: "japanese", fr: "french", ru: "russian" };
  function fishName(fish) {
    if (!fish) return "";
    if (lang === "zh") return fish.name;
    const species = window.SPECIES_DATA?.find((item) => Number(item.id) === Number(fish.id));
    return (species && species[SPECIES_FIELDS[lang]]) || fishName(fish);
  }
  function environmentSummary(fish) {
    if (!fish) return t("本海域六种鱼已全部钓获");
    const temp = temperatureNow();
    const depth = depthNow();
    const tempOk = temp >= fish.temp[0] && temp <= fish.temp[1];
    const depthOk = depth >= fish.depth[0] && depth <= fish.depth[1];
    if (tempOk && depthOk) return t("水温与深度已满足");
    const parts = [];
    if (!tempOk) parts.push(t("水温 {now}°C 未在 {a}–{b}°C 之间", { now: temp.toFixed(1), a: fish.temp[0], b: fish.temp[1] }));
    if (!depthOk) parts.push(t("水深 {now}m 未在 {a}–{b}m 之间", { now: depth.toFixed(1), a: fish.depth[0], b: fish.depth[1] }));
    return parts.join(" · ");
  }
  const depthNow = () => currentSea().depthStart + state.x * currentSea().depthSpan / 30;
  const temperatureNow = () => {
    const sea = currentSea();
    const minute = ((state.minutes % 1440) + 1440) % 1440;
    const curve = minute <= 720 ? minute / 720 : 1 - (minute - 720) / 720;
    return sea.tempMin + curve * (sea.tempMax - sea.tempMin);
  };
  const formatTime = () => {
    const minute = Math.floor(state.minutes) % 1440;
    return `${String(Math.floor(minute / 60)).padStart(2, "0")}:${String(minute % 60).padStart(2, "0")}`;
  };
  const directionName = () => ["北", "东北", "东", "东南", "南", "西南", "西", "西北"][Math.round((state.heading * 180 / Math.PI + 360) % 360 / 45) % 8];

  const state = {
    mode: "static", entered: false, phase: "menu", x: 12, y: 15, minutes: 480,
    heading: 0, viewYaw: 0, viewPitch: -0.04, player: { x: 0, z: 1.1 }, nearEdge: false,
    sea: 0, caughtBySea: [[], [], [], []], bait: null, rod: null, caught: [], modal: null, logId: 36, eligibleSince: null,
    biteAt: null, waitStarted: null, challenge: null, lastResult: null, resultShown: false,
    reel: { times: [], down: false, downAt: 0, holdSince: 0, ignoreClick: false }, boundaryToastAt: 0,
    ticketName: "", ticketData: "", ticketSea: 0, ticketDates: [0, 0, 0, 0]
  };

  state.caught = state.caughtBySea[0];

  let engine = null;
  let animationFrame = 0;
  let lastFrame = 0;
  let lastUIUpdate = 0;
  let toastTimer = 0;
  let resultTimer = 0;
  const heldKeys = new Set();

  function headerHTML() {
    return `<div class="df-heading">
          <button class="df-seal" type="button" id="df-seal" data-action="sea-map" aria-label="${t("海域图")}" title="${t("海域图")}">${t("黄海")}</button>
          <div><h2 id="df-title">${t("循海图，入沧溟")}</h2><p id="df-subtitle">${currentSea().en} · ${t("第一人称帆船垂钓")}</p></div>
          <button class="df-museum-button" type="button" data-tool="museum"><span class="df-museum-icon" aria-hidden="true"><img src="${encodeURI("1.前言.png")}" alt=""></span><span class="df-museum-copy"><strong>${t("垂钓博物志")}</strong><small>${t("进馆览阅")}</small></span></button>
        </div>
        <div class="df-header-actions">
          <button class="df-ghost-button" type="button" data-action="demo-time" title="${t("把时间调到清晨六点")}">${t("调至 06:00")}</button>
          <button class="df-ghost-button" type="button" data-action="guide">${t("新手导览")}</button>
          <button class="df-ghost-button df-next-button" type="button" data-action="next-sea" id="df-next-button" hidden></button>
          <button class="df-ghost-button" type="button" data-action="ticket" id="df-ticket-button" hidden>${t("金奖券")}</button>
          <button class="df-ghost-button" type="button" data-action="reset-prototype">${t("重新开始")}</button>
        </div>`;
  }

  function stageHTML() {
    return `<div class="df-vignette"></div>
        <div class="df-lightning-flash" id="df-lightning-flash" aria-hidden="true"></div>
        <div class="df-sky-layer" aria-hidden="true"></div>
        <div class="df-overlay df-instruments" aria-label="${t("垂钓仪表工具栏")}">
          ${TOOLS.map(([key, label]) => `<button class="df-instrument" type="button" data-tool="${key}"><span class="df-instrument-icon" aria-hidden="true"><img src="fishing/tool-${key}.jpg" alt=""></span><span class="df-instrument-copy"><small>${t(label)}</small><strong id="df-tool-${key}">--</strong></span></button>`).join("")}
        </div>
        <aside class="df-overlay df-panel df-fish-menu" aria-label="${t("鱼类解锁菜单")}">
          <p class="df-menu-kicker" id="df-menu-kicker">YELLOW SEA · 06</p><h3 id="df-menu-title">${t("黄海垂钓序列")}</h3>
          <p class="df-menu-rule">${t("每次仅可钓当前最新解锁的一种。点击鱼名查阅日志。")}</p>
          <div class="df-fish-list" id="df-fish-list"></div>
          <button class="df-light-button df-log-button" type="button" data-tool="log">${t("查阅垂钓日志")}</button>
          <button class="df-light-button df-next-button" type="button" data-action="next-sea" id="df-next-menu-button" hidden></button>
        </aside>
        <button class="df-overlay df-panel df-mini-map" type="button" data-tool="map" aria-label="${t("放大俯瞰全景地图")}">
          <span class="df-mini-map-head"><span>30 × 30 km</span><span id="df-mini-map-sea">${t("黄海")}</span></span>
          <span class="df-map" id="df-mini-map"><span class="df-map-north">N</span><span class="df-map-boat" data-map-boat></span></span>
          <span class="df-map-coordinates"><span data-coordinates>X 12.0 · Y 15.0</span><span>km</span></span>
          <span class="df-depth-track"><span class="df-depth-fill" data-depth-fill></span></span>
        </button>
        <div class="df-overlay df-center-status"><span class="df-status-pill" id="df-status">${t("请选择{sea}登船", { sea: t(currentSea().name) })}</span></div>
        <div class="df-toast" id="df-toast" role="status" aria-live="polite" hidden></div>
        <section class="df-overlay df-panel df-challenge" id="df-challenge" hidden aria-label="${t("收杆力度挑战")}">
          <div class="df-challenge-head"><strong id="df-challenge-stage"></strong><span id="df-challenge-time">10.0 s</span></div>
          <p class="df-challenge-instruction" id="df-challenge-instruction"></p>
          <div class="df-force-readout"><span>${t("实时收杆力度")}</span><strong><span id="df-force-value">0</span> N</strong></div>
          <div class="df-force-meter"><span class="df-force-target" id="df-force-target"></span><span class="df-force-fill" id="df-force-fill"></span></div>
          <div class="df-force-ticks"><span>0</span><span>10</span><span>20</span><span>30</span><span>40</span><span>50</span><span>60</span><span>70N</span></div>
          <p class="df-challenge-warning" id="df-challenge-warning" hidden></p>
          <p class="df-demo-note">${t("按提示节奏点击；力度必须落在标示区间内才能保持猎物。")}</p>
        </section>
        <div class="df-overlay df-bottom-bar">
          <div class="df-panel df-movement" aria-label="${t("甲板移动与航向控制")}">
            <div class="df-key-group">
              <div class="df-key-row"><button class="df-key" type="button" data-hold="ArrowUp" aria-label="${t("向前移动")}">↑</button></div>
              <div class="df-key-row"><button class="df-key" type="button" data-hold="ArrowLeft" aria-label="${t("向左移动")}">←</button><button class="df-key" type="button" data-hold="ArrowDown" aria-label="${t("向后移动")}">↓</button><button class="df-key" type="button" data-hold="ArrowRight" aria-label="${t("向右移动")}">→</button></div>
              <small>${t("甲板移动")}</small>
            </div>
            <span class="df-movement-divider" aria-hidden="true"></span>
            <div class="df-key-group">
              <div class="df-key-row"><button class="df-key" type="button" data-hold="KeyS" aria-label="${t("帆船前进")}" title="${t("前进")}">S</button><button class="df-key" type="button" data-hold="KeyK" aria-label="${t("帆船后退")}" title="${t("后退")}">K</button></div>
              <div class="df-key-row"><button class="df-key" type="button" data-hold="KeyR" aria-label="${t("船头顺时针转向")}" title="${t("顺转")}">R</button><button class="df-key" type="button" data-hold="KeyL" aria-label="${t("船头逆时针转向")}" title="${t("逆转")}">L</button></div>
              <small>${t("航行 · 转向")}</small>
            </div>
          </div>
          <div class="df-panel df-fishing-console">
            <div class="df-equipment-line"><span>${t("目标")} <strong id="df-current-target">${t("鲽形目")}</strong></span><span><strong id="df-selected-bait">${t("未选饵料")}</strong> · <strong id="df-selected-rod">${t("未选钓竿")}</strong></span></div>
            <div class="df-action-row"><button class="df-action is-primary" id="df-cast-button" type="button" data-action="cast">${t("抛竿")}</button><button class="df-action" id="df-reel-button" type="button" data-action="reel" disabled>${t("收杆")}</button><button class="df-action" id="df-reset-cast-button" type="button" data-action="reset-cast" disabled>${t("起杆重钓")}</button></div>
            <p class="df-cast-hint" id="df-cast-hint">${t("方向键移动至船沿，选好饵料与钓竿后抛竿；拖动画面试转视角。")}</p>
          </div>
        </div>
        <section class="df-launch" id="df-launch">
          <canvas class="df-fly-canvas" id="df-fly-canvas" aria-hidden="true"></canvas>
          <div class="df-launch-inner">
            <p class="df-launch-kicker">CHINA SEAS · NAVIGATION</p><h3>${t("循海图，入沧溟")}</h3>
            <p class="df-launch-intro">${t("四片海域各六种鱼，依序解锁；选好装备、贴住船沿，在适宜的水温与水深抛竿。")}</p>
          </div>
          <div class="df-sea-grid" id="df-sea-grid"></div>
          <div class="df-launch-foot"><span id="df-launch-foot-sea">${t("黄海 · 30 × 30 km · 六种鱼")}</span><button class="df-light-button" type="button" data-action="guide">${t("先看操作导览")}</button></div>
        </section>`;
  }

  function modalShellHTML() {
    return `<section class="df-dialog" id="df-dialog" role="dialog" aria-modal="true" aria-labelledby="df-dialog-title">
          <header class="df-dialog-head"><div><h3 id="df-dialog-title"></h3><p id="df-dialog-subtitle"></p></div><button class="df-dialog-close" type="button" data-action="close-modal" aria-label="${t("关闭")}">×</button></header>
          <div class="df-dialog-body" id="df-dialog-body"></div>
        </section>`;
  }

  root.innerHTML = `<div class="df-prototype">
      <header class="df-header" id="df-header">${headerHTML()}</header>
      <div class="df-stage" id="df-stage">
        <canvas class="df-canvas" id="df-canvas" aria-label="${t("可拖动旋转视角的帆船三维场景")}"></canvas>
        <div class="df-ui" id="df-ui"></div>
      </div>
      <div class="df-modal-backdrop" id="df-modal" hidden>${modalShellHTML()}</div>
    </div>`;
  $("#df-ui").innerHTML = stageHTML();
  updateSeaChrome();

  function isActive() { return state.mode === "dynamic" && !pagePanel.hidden && !document.hidden; }
  function targetOrLast() { return currentTarget() || FISH[FISH.length - 1]; }
  function speciesById(id) { return FISH.find((fish) => fish.id === Number(id)) || targetOrLast(); }
  function hasDish(id) { return Boolean(window.DISHES && window.DISHES[id]); }

  function renderFishList() {
    $("#df-fish-list").innerHTML = FISH.map((fish, index) => {
      const caught = state.caught.includes(fish.id);
      const current = index === state.caught.length;
      const locked = index > state.caught.length;
      const status = caught ? t("已捕获") : current ? t("可垂钓") : t("未解锁");
      const name = fishName(fish);
      return `<button class="df-fish-item${caught ? " is-caught" : ""}${current ? " is-current" : ""}${locked ? " is-locked" : ""}" type="button" data-log-species="${fish.id}" aria-label="${t("查看{name}垂钓日志", { name })}"><span class="df-fish-number">0${index + 1}</span><span class="df-fish-name">${name}</span><span class="df-fish-state">${status}</span></button>`;
    }).join("");
  }


  function seaCardsHTML() {
    return SEAS.map((sea, index) => {
      const unlocked = seaUnlocked(index);
      const done = seaDone(index);
      const label = done ? t("已全部钓获") : unlocked ? t("已开放") : t("未开放");
      const summary = done
        ? `${t("六种鱼均已登舟")}<br>${t("可查看金奖券")}`
        : unlocked
          ? `${t(sea.windFrom)}${t("风")} · ${t("{level}级", { level: sea.level })}<br>${t("六种鱼依次解锁")}<br>${t("初始水深 {value}m", { value: Math.round(sea.depthStart + sea.startX * sea.depthSpan / 30) })}`
          : `${t(sea.windFrom)}${t("风")} · ${t("{level}级", { level: sea.level })}<br>${t("钓毕前一片海域后开放")}`;
      return `<button class="df-sea-card" type="button" data-sea-key="${sea.key}"${unlocked ? ` data-action="enter-sea" data-sea="${index}"` : " disabled"}><span class="df-sea-photo" aria-hidden="true" style="background-image:url('${sea.photo}')"></span><span class="df-sea-index">0${index + 1} / ${sea.code}</span><span class="df-sea-state">${label}</span><h4>${t(sea.name)}</h4><span class="df-sea-swatch" aria-hidden="true" style="--df-sky:${sea.sky};--df-sea:${sea.sea}"></span><p>${summary}</p></button>`;
    }).join("");
  }

  function updateSeaChrome() {
    const sea = currentSea();
    $("#df-seal").textContent = sea.name;
    $("#df-seal").setAttribute("aria-label", t("海域图"));
    $("#df-title").textContent = t("循海图，入沧溟");
    $("#df-subtitle").textContent = `${sea.en} · ${t("第一人称帆船垂钓")}`;
    $("#df-menu-kicker").textContent = `${sea.en} · 06`;
    $("#df-menu-title").textContent = t("{sea}垂钓序列", { sea: t(sea.name) });
    $("#df-mini-map-sea").textContent = t(sea.name);
    $("#df-launch-foot-sea").textContent = t("{sea} · 30 × 30 km · 六种鱼", { sea: t(sea.name) });
    $("#df-sea-grid").innerHTML = seaCardsHTML();
    window.CangmingFly?.refresh();
    $("#df-ticket-button").hidden = !SEAS.some((_, index) => seaDone(index));
    const nextIndex = seaDone(state.sea) && state.sea + 1 < SEAS.length ? state.sea + 1 : -1;
    ["#df-next-button", "#df-next-menu-button"].forEach((selector) => {
      const button = $(selector);
      if (!button) return;
      button.hidden = nextIndex < 0;
      if (nextIndex >= 0) button.textContent = t("前往{sea}海域", { sea: t(SEAS[nextIndex].name) });
    });
    $("#df-canvas")?.setAttribute("aria-label", t("可拖动旋转视角的{sea}帆船三维场景", { sea: t(sea.name) }));
  }

  function enterSea(index) {
    if (!seaUnlocked(index)) { toast(t("请先钓毕前一片海域")); return; }
    state.sea = index;
    FISH = SEA_FISH[index];
    state.caught = state.caughtBySea[index];
    state.logId = FISH[0].id;
    Object.assign(state, {
      entered: true, phase: "sailing", x: SEAS[index].startX, y: SEAS[index].startY,
      nearEdge: false, biteAt: null, eligibleSince: null, challenge: null,
      lastResult: null, resultShown: false, player: { x: 0, z: 1.1 }
    });
    clearTimeout(resultTimer);
    $("#df-modal").hidden = true;
    state.modal = null;
    $("#df-launch").hidden = true;
    engine?.setSea(index);
    engine?.clearCast();
    updateSeaChrome();
    renderFishList();
    updateUI(performance.now());
    toast(t("已进入{sea}。先移动至船沿，并按日志选择装备", { sea: t(SEAS[index].name) }));
  }

  function renderShell() {
    const open = state.modal ? { type: state.modal.type, data: state.modal.data } : null;
    $("#df-header").innerHTML = headerHTML();
    $("#df-ui").innerHTML = stageHTML();
    $("#df-modal").innerHTML = modalShellHTML();
    $("#df-canvas")?.setAttribute("aria-label", t("可拖动旋转视角的{sea}帆船三维场景", { sea: t(currentSea().name) }));
    $("#df-launch").hidden = state.entered;
    $("#df-modal").hidden = true;
    updateSeaChrome();
    renderFishList();
    updateUI(performance.now());
    if (open) openModal(open.type, open.data);
  }

  function watchLanguage() {
    new MutationObserver(() => {
      const next = detectLang();
      if (next === lang) return;
      lang = next;
      renderShell();
    }).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
  }

  function setMode(mode) {
    state.mode = mode;
    root.hidden = false;
    pagePanel.setAttribute("aria-labelledby", "df-title");
    ensureEngine();
    if (state.phase === "result" && state.lastResult && !state.resultShown) showStoredResult();
    startLoop();
  }

  function ensureEngine() {
    if (engine) { engine.resize(); return; }
    if (!window.THREE) {
      $("#df-status").textContent = "三维引擎未能载入，请检查本地 vendor/three.min.js";
      return;
    }
    try { engine = createWorld(); engine.setSea(state.sea); }
    catch (error) {
      console.error("动态垂钓初始化失败", error);
      $("#df-status").textContent = "当前浏览器无法初始化WebGL三维场景";
    }
  }

  function createWorld() {
    const THREE = window.THREE;
    const canvas = $("#df-canvas");
    const stage = $("#df-stage");
    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance" });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.25));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    renderer.shadowMap.enabled = false;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    const scene = new THREE.Scene();
    let sceneSea = SEAS[0];
    stage.dataset.weather = sceneSea.weather;
    scene.background = new THREE.Color(sceneSea.daySky);
    scene.fog = new THREE.FogExp2(sceneSea.daySky, sceneSea.fog);
    const camera = new THREE.PerspectiveCamera(67, 1, 0.05, 750);
    camera.rotation.order = "YXZ";
    scene.add(camera);
    const hemi = new THREE.HemisphereLight(0xc8e9f0, 0x294438, 1.8);
    scene.add(hemi);
    const sun = new THREE.DirectionalLight(0xfff1cf, 2.5);
    sun.position.set(40, 65, -30);
    sun.castShadow = true;
    sun.shadow.mapSize.set(1024, 1024);
    sun.shadow.camera.left = -15; sun.shadow.camera.right = 15; sun.shadow.camera.top = 15; sun.shadow.camera.bottom = -15;
    scene.add(sun);

    /* 按海域切换的云层、雨幕与闪电 */
    function cloudTexture() {
      const cloudCanvas = document.createElement("canvas");
      cloudCanvas.width = 256;
      cloudCanvas.height = 128;
      const paint = cloudCanvas.getContext("2d");
      [[74, 80, 54], [130, 62, 64], [192, 80, 52], [112, 90, 58]].forEach(([bx, by, radius]) => {
        const gradient = paint.createRadialGradient(bx, by, 0, bx, by, radius);
        gradient.addColorStop(0, "rgba(255,255,255,0.95)");
        gradient.addColorStop(0.58, "rgba(255,255,255,0.5)");
        gradient.addColorStop(1, "rgba(255,255,255,0)");
        paint.fillStyle = gradient;
        paint.fillRect(0, 0, 256, 128);
      });
      return new THREE.CanvasTexture(cloudCanvas);
    }
    const cloudMap = cloudTexture();
    const clouds = [];
    for (let i = 0; i < 20; i += 1) {
      const material = new THREE.SpriteMaterial({ map: cloudMap, color: 0xffffff, transparent: true, opacity: 0, depthWrite: false, fog: false });
      const sprite = new THREE.Sprite(material);
      const radius = 120 + Math.random() * 150;
      const angle = Math.random() * Math.PI * 2;
      sprite.position.set(Math.cos(angle) * radius, 32 + Math.random() * 34, Math.sin(angle) * radius);
      sprite.scale.set(90 + Math.random() * 70, 30 + Math.random() * 24, 1);
      sprite.userData.speed = 0.7 + Math.random() * 1.4;
      scene.add(sprite);
      clouds.push(sprite);
    }

    const rainCount = 700;
    const rainPositions = new Float32Array(rainCount * 6);
    for (let i = 0; i < rainCount; i += 1) {
      const x = (Math.random() - 0.5) * 150;
      const z = (Math.random() - 0.5) * 150;
      const y = Math.random() * 60;
      rainPositions.set([x, y, z, x, y - 1.6, z], i * 6);
    }
    const rainGeometry = new THREE.BufferGeometry();
    rainGeometry.setAttribute("position", new THREE.BufferAttribute(rainPositions, 3));
    const rain = new THREE.LineSegments(rainGeometry, new THREE.LineBasicMaterial({ color: 0xbdd4e6, transparent: true, opacity: 0.32 }));
    rain.visible = false;
    scene.add(rain);

    const boltGeometry = new THREE.BufferGeometry();
    boltGeometry.setAttribute("position", new THREE.BufferAttribute(new Float32Array(13 * 3), 3));
    const bolt = new THREE.Line(boltGeometry, new THREE.LineBasicMaterial({ color: 0xeaf4ff, transparent: true, opacity: 0 }));
    bolt.visible = false;
    scene.add(bolt);
    const sunCanvas = document.createElement("canvas");
    sunCanvas.width = 128;
    sunCanvas.height = 128;
    const sunPaint = sunCanvas.getContext("2d");
    const sunGlow = sunPaint.createRadialGradient(64, 64, 2, 64, 64, 62);
    sunGlow.addColorStop(0, "rgba(255,252,226,1)");
    sunGlow.addColorStop(0.22, "rgba(255,244,190,0.95)");
    sunGlow.addColorStop(0.5, "rgba(255,226,150,0.35)");
    sunGlow.addColorStop(1, "rgba(255,220,140,0)");
    sunPaint.fillStyle = sunGlow;
    sunPaint.fillRect(0, 0, 128, 128);
    const sunDisc = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(sunCanvas), transparent: true, opacity: 0, depthWrite: false, fog: false, blending: THREE.AdditiveBlending }));
    sunDisc.scale.set(26, 26, 1);
    scene.add(sunDisc);

    let flash = 0;
    let nextFlash = 3;

    function strikeLightning() {
      const attribute = boltGeometry.attributes.position;
      const baseX = (Math.random() - 0.5) * 90;
      const baseZ = -55 - Math.random() * 25;
      for (let i = 0; i < 13; i += 1) {
        const p = i / 12;
        attribute.setXYZ(i, baseX + Math.sin(i * 2.4 + p * 6) * (8 - i * 0.35), 70 - p * 48, baseZ + (Math.random() - 0.5) * 4);
      }
      attribute.needsUpdate = true;
      flash = 0.9;
      bolt.visible = true;
    }

    function updateWeather(t, dt, ox, oz, daylight) {
      sunDisc.visible = sceneSea.weather === "clear";
      if (sunDisc.visible) {
        sunDisc.position.set(camera.position.x, camera.position.y + 130, camera.position.z);
        sunDisc.material.opacity = 0.35 + daylight * 0.65;
      }
      const cloudOpacity = sceneSea.cloud * (sceneSea.weather === "storm" ? 0.95 : 0.8);
      clouds.forEach((sprite) => {
        sprite.material.color.setHex(sceneSea.cloudColor);
        sprite.material.opacity = cloudOpacity;
        sprite.position.x += sprite.userData.speed * dt;
        if (sprite.position.x > 380) sprite.position.x = -380;
      });
      rain.visible = sceneSea.rain > 0;
      if (rain.visible) {
        rain.position.set(ox, 0, oz);
        const attribute = rainGeometry.attributes.position;
        for (let i = 0; i < rainCount; i += 1) {
          let y = attribute.getY(i * 2) - 58 * dt;
          if (y < 0) y = 60;
          const x = attribute.getX(i * 2);
          const z = attribute.getZ(i * 2);
          attribute.setXYZ(i * 2, x, y, z);
          attribute.setXYZ(i * 2 + 1, x, y - 1.6, z);
        }
        attribute.needsUpdate = true;
      }
      if (sceneSea.lightning) {
        nextFlash -= dt;
        if (nextFlash <= 0) {
          strikeLightning();
          nextFlash = 3.2 + Math.random() * 4.8;
        }
        flash = Math.max(0, flash - dt * 1.35);
        bolt.material.opacity = flash;
        bolt.visible = flash > 0.02;
        if (flash > 0) {
          hemi.intensity += flash * 5.2;
          sun.intensity += flash * 3.4;
          scene.background.lerp(new THREE.Color(0xdce9ff), flash * 0.6);
          scene.fog.color.lerp(new THREE.Color(0xdce9ff), flash * 0.5);
        }
        const flashLayer = $("#df-lightning-flash");
        if (flashLayer) flashLayer.style.opacity = String(Math.min(0.85, flash * 0.75));
      } else {
        bolt.visible = false;
        flash = 0;
        const flashLayer = $("#df-lightning-flash");
        if (flashLayer) flashLayer.style.opacity = "0";
      }
    }

    const oceanGeometry = new THREE.PlaneGeometry(700, 700, 96, 96);
    const oceanMaterial = new THREE.MeshPhongMaterial({ color: sceneSea.seaDay, specular: 0xa8d5d2, shininess: 78, transparent: true, opacity: 0.94, side: THREE.DoubleSide });
    const ocean = new THREE.Mesh(oceanGeometry, oceanMaterial);
    ocean.rotation.x = -Math.PI / 2;
    ocean.receiveShadow = true;
    scene.add(ocean);
    const oceanBase = Float32Array.from(oceanGeometry.attributes.position.array);

    /* 世界固定的浮标、泡沫斑与浪纹，为航行提供近景参照 */
    function buildBuoys() {
      const buoys = [];
      const ringMaterial = new THREE.MeshStandardMaterial({ color: 0xd9d2ba, roughness: 0.7 });
      const bodyMaterials = [new THREE.MeshStandardMaterial({ color: 0xc8503c, roughness: 0.6 }), new THREE.MeshStandardMaterial({ color: 0xe7dfc4, roughness: 0.6 })];
      for (let gx = -4; gx <= 4; gx += 1) {
        for (let gz = -4; gz <= 4; gz += 1) {
          if (gx === 0 && gz === 0) continue;
          const group = new THREE.Group();
          group.position.set(gx * 34 + (gz % 2) * 7, 0, gz * 34 + (gx % 2) * 5);
          const body = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.28, 0.66, 10), bodyMaterials[(gx + gz + 8) % 2]);
          body.position.y = 0.2;
          group.add(body);
          const ring = new THREE.Mesh(new THREE.TorusGeometry(0.3, 0.06, 6, 14), ringMaterial);
          ring.rotation.x = Math.PI / 2;
          ring.position.y = 0.12;
          group.add(ring);
          const top = new THREE.Mesh(new THREE.SphereGeometry(0.16, 10, 8), bodyMaterials[(gx + gz + 9) % 2]);
          top.position.y = 0.58;
          group.add(top);
          group.userData.phase = gx * 1.3 + gz * 0.7;
          scene.add(group);
          buoys.push(group);
        }
      }
      return buoys;
    }
    const buoys = buildBuoys();

    function buildFoam() {
      const patches = [];
      for (let i = 0; i < 64; i += 1) {
        const patch = new THREE.Mesh(new THREE.CircleGeometry(0.8 + (i % 5) * 1.3, 16), new THREE.MeshBasicMaterial({ color: 0xdfeee9, transparent: true, opacity: 0.14, depthWrite: false }));
        patch.rotation.x = -Math.PI / 2;
        patch.position.set((Math.random() - 0.5) * 300, 0.03, (Math.random() - 0.5) * 300);
        patch.userData.phase = i * 0.7;
        scene.add(patch);
        patches.push(patch);
      }
      return patches;
    }
    const foamPatches = buildFoam();

    function buildStreaks() {
      const streaks = [];
      for (let i = 0; i < 46; i += 1) {
        const streak = new THREE.Mesh(new THREE.PlaneGeometry(0.16 + (i % 3) * 0.1, 2.6 + (i % 4) * 1.6), new THREE.MeshBasicMaterial({ color: 0xd7ece6, transparent: true, opacity: 0.12, depthWrite: false }));
        streak.rotation.x = -Math.PI / 2;
        streak.rotation.z = Math.random() * Math.PI;
        streak.position.set((Math.random() - 0.5) * 260, 0.035, (Math.random() - 0.5) * 260);
        streak.userData.phase = i * 0.9;
        scene.add(streak);
        streaks.push(streak);
      }
      return streaks;
    }
    const waveStreaks = buildStreaks();

    function buildDebris() {
      const debris = [];
      const kelpMaterial = new THREE.MeshStandardMaterial({ color: 0x4a6142, roughness: 0.9 });
      const woodMaterial = new THREE.MeshStandardMaterial({ color: 0x6a4a30, roughness: 0.9 });
      for (let i = 0; i < 34; i += 1) {
        let item;
        if (i % 3 === 0) {
          item = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.09, 0.22), woodMaterial);
        } else {
          item = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.5, 5), kelpMaterial);
          item.rotation.z = Math.PI / 2;
        }
        item.position.set((Math.random() - 0.5) * 120, 0.06, (Math.random() - 0.5) * 120);
        item.userData.phase = i * 1.1;
        item.userData.spin = (Math.random() - 0.5) * 0.25;
        scene.add(item);
        debris.push(item);
      }
      return debris;
    }
    const debrisItems = buildDebris();

    const wakeMaterial = new THREE.MeshBasicMaterial({ color: 0xeaf6ef, transparent: true, opacity: 0.3, depthWrite: false });
    const wakeTrail = [];
    for (let i = 0; i < 16; i += 1) {
      const quad = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), wakeMaterial.clone());
      quad.rotation.x = -Math.PI / 2;
      quad.visible = false;
      scene.add(quad);
      wakeTrail.push(quad);
    }
    let wakeTimer = 0;
    let wakeHistory = [];

    const boat = buildBoat(THREE);
    scene.add(boat);
    const land = buildLand(THREE);
    scene.add(land);

    const bobber = new THREE.Mesh(new THREE.SphereGeometry(0.09, 12, 8), new THREE.MeshStandardMaterial({ color: 0xd55c43, roughness: 0.45 }));
    bobber.visible = false;
    scene.add(bobber);
    const lineGeometry = new THREE.BufferGeometry();
    lineGeometry.setAttribute("position", new THREE.BufferAttribute(new Float32Array(25 * 3), 3));
    const fishingLine = new THREE.Line(lineGeometry, new THREE.LineBasicMaterial({ color: 0xe8e4cf, transparent: true, opacity: 0.72 }));
    fishingLine.visible = false;
    scene.add(fishingLine);
    const castTarget = new THREE.Vector3(0, 0.03, -8);
    let castAnimation = null;
    let lastRender = 0;
    let lastNormals = 0;
    let rodSegments = [];
    let rodGuides = [];
    let reelSpool = null;
    let reelHandle = null;
    let rodTipLocal = new THREE.Vector3();
    let rodGroup = new THREE.Group();
    camera.add(rodGroup);

    const ROD_SPECS = {
      "2.2m海竿": { length: 1, color: 0x241d18, radius: 1, reel: "spinning", wrap: 0x8c6a3d, guides: 5 },
      "3m手竿": { length: 0.86, color: 0xb07b3f, radius: 0.78, reel: null, wrap: 0x6b4a2a, guides: 3 },
      "2.5m甩杆": { length: 0.95, color: 0x7a3b2c, radius: 0.9, reel: "baitcaster", wrap: 0x9a7a44, guides: 4 },
      "3m甩杆": { length: 1.06, color: 0x6b2f28, radius: 0.94, reel: "baitcaster", wrap: 0x9a7a44, guides: 5 },
      "5m矶竿": { length: 1.2, color: 0x39423d, radius: 0.96, reel: "spinning", wrap: 0xb9a068, guides: 6 },
      "5m强化矶竿": { length: 1.22, color: 0x1f2a2d, radius: 1.08, reel: "spinning", wrap: 0xcbb27a, guides: 6 }
    };

    function buildRod() {
      camera.remove(rodGroup);
      rodGroup = new THREE.Group();
      camera.add(rodGroup);
      rodSegments = [];
      rodGuides = [];
      const rod = state.rod || "2.2m海竿";
      const spec = ROD_SPECS[rod] || ROD_SPECS["2.2m海竿"];
      const material = new THREE.MeshStandardMaterial({ color: spec.color, roughness: 0.38, metalness: rod.includes("强化") ? 0.5 : 0.16 });
      const segmentGeometry = new THREE.CylinderGeometry(0.013, 0.019, 1, 8);
      for (let i = 0; i < 14; i += 1) {
        const segment = new THREE.Mesh(segmentGeometry, material);
        rodGroup.add(segment);
        rodSegments.push(segment);
      }
      const guideMaterial = new THREE.MeshStandardMaterial({ color: 0xc9c2ac, roughness: 0.3, metalness: 0.78 });
      for (let i = 0; i < spec.guides; i += 1) {
        const guide = new THREE.Mesh(new THREE.TorusGeometry(0.019 + i * 0.001, 0.0042, 6, 12), guideMaterial);
        rodGroup.add(guide);
        rodGuides.push(guide);
      }
      const gripMaterial = new THREE.MeshStandardMaterial({ color: rod.includes("手竿") ? 0xb98a4f : 0x2d2118, roughness: 0.9 });
      const grip = new THREE.Mesh(new THREE.CylinderGeometry(0.032 * spec.radius, 0.037 * spec.radius, 0.44, 12), gripMaterial);
      grip.position.set(0.36, -0.62, -0.36);
      grip.rotation.x = 0.32;
      rodGroup.add(grip);
      for (let i = 0; i < 4; i += 1) {
        const wrap = new THREE.Mesh(new THREE.TorusGeometry(0.034 * spec.radius, 0.004, 5, 14), new THREE.MeshStandardMaterial({ color: spec.wrap, roughness: 0.5, metalness: 0.4 }));
        wrap.position.set(0.36, -0.76 + i * 0.095, -0.31 + i * 0.03);
        wrap.rotation.x = Math.PI / 2 - 0.32;
        rodGroup.add(wrap);
      }
      if (rod.includes("强化")) {
        for (let i = 0; i < 3; i += 1) {
          const band = new THREE.Mesh(new THREE.TorusGeometry(0.03, 0.0055, 6, 14), new THREE.MeshStandardMaterial({ color: 0xd3c08a, metalness: 0.85, roughness: 0.25 }));
          band.position.set(0.34, -0.1 - i * 0.34, -0.6 - i * 0.42);
          band.rotation.x = Math.PI / 2 - 0.1;
          rodGroup.add(band);
        }
      }
      reelSpool = null;
      reelHandle = null;
      if (spec.reel) {
        const reel = new THREE.Mesh(new THREE.TorusGeometry(0.082, 0.023, 8, 18), new THREE.MeshStandardMaterial({ color: spec.reel === "baitcaster" ? 0x5c4630 : 0xa18b56, metalness: 0.72, roughness: 0.28 }));
        reel.position.set(0.4, -0.46, -0.62);
        reel.rotation.y = Math.PI / 2;
        rodGroup.add(reel);
        reelSpool = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.052, 14), new THREE.MeshStandardMaterial({ color: 0x6f5f3c, metalness: 0.6, roughness: 0.42 }));
        reelSpool.position.copy(reel.position);
        reelSpool.rotation.z = Math.PI / 2;
        rodGroup.add(reelSpool);
        reelHandle = new THREE.Mesh(new THREE.BoxGeometry(0.076, 0.016, 0.016), new THREE.MeshStandardMaterial({ color: 0xcbb27a, metalness: 0.6, roughness: 0.35 }));
        reelHandle.position.set(0.4, -0.55, -0.62);
        rodGroup.add(reelHandle);
      }
      rodGroup.userData.length = spec.length;
      updateRod(0);
    }

    function updateRod(force) {
      if (!rodSegments.length) return;
      const length = rodGroup.userData.length || 1;
      const bend = clamp(force / 70, 0, 1);
      const butt = new THREE.Vector3(0.36, -0.54, -0.5);
      const tip = new THREE.Vector3(0.58 - bend * 0.16, -bend * 0.46, -2.25 * length + bend * 0.42);
      const control = butt.clone().lerp(tip, 0.56);
      control.y += 0.16 - bend * 0.42;
      const curve = new THREE.QuadraticBezierCurve3(butt, control, tip);
      const points = curve.getPoints(14);
      for (let i = 0; i < rodSegments.length; i += 1) {
        setCylinderBetween(THREE, rodSegments[i], points[i], points[i + 1]);
        const taper = 1 - i / (rodSegments.length * 1.18);
        rodSegments[i].scale.x = taper;
        rodSegments[i].scale.z = taper;
      }
      rodGuides.forEach((guide, index) => {
        const at = 3 + index * 2;
        guide.position.copy(points[at]);
        guide.quaternion.copy(rodSegments[at].quaternion);
      });
      rodTipLocal.copy(tip);
    }

    function cast(now) {
      const direction = new THREE.Vector3();
      camera.getWorldDirection(direction);
      direction.y = 0;
      if (direction.lengthSq() < 0.01) direction.set(0, 0, -1);
      direction.normalize();
      castTarget.copy(boat.position).addScaledVector(direction, 8);
      castTarget.y = 0.04;
      bobber.visible = true;
      fishingLine.visible = true;
      castAnimation = { start: now, from: camera.localToWorld(rodTipLocal.clone()) };
      if (fishLayer) { fishLayer.style.display = "none"; fishLayer.style.opacity = "0"; }
    }

    function clearCast() {
      bobber.visible = false;
      fishingLine.visible = false;
      castAnimation = null;
      if (fishLayer) { fishLayer.style.display = "none"; fishLayer.style.opacity = "0"; }
      fishAnimation = null;
      disposeSplash();
      wakeHistory = [];
      updateRod(0);
    }

    let fishLayer = null;
    let fishImg = null;
    let fishAnimation = null;
    let splashRing = null;
    let splashRing2 = null;
    let splashFoam = null;
    let splashBurst = null;
    let splashPoints = null;
    let splashVelocities = [];
    let splashMist = [];
    let splashStart = 0;
    let cameraShake = 0;
    const preloadedFish = new Set();
    let softSpriteTexture = null;
    let mistSpriteTexture = null;
    let burstSpriteTexture = null;

    function mistTexture() {
      if (mistSpriteTexture) return mistSpriteTexture;
      const canvas = document.createElement("canvas");
      canvas.width = 128;
      canvas.height = 128;
      const ctx = canvas.getContext("2d");
      const gradient = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
      gradient.addColorStop(0, "rgba(255,255,255,0.95)");
      gradient.addColorStop(0.55, "rgba(250,255,253,0.82)");
      gradient.addColorStop(0.78, "rgba(238,252,248,0.4)");
      gradient.addColorStop(1, "rgba(232,250,245,0)");
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, 128, 128);
      mistSpriteTexture = new THREE.CanvasTexture(canvas);
      return mistSpriteTexture;
    }

    function burstTexture() {
      if (burstSpriteTexture) return burstSpriteTexture;
      const canvas = document.createElement("canvas");
      canvas.width = 256;
      canvas.height = 256;
      const ctx = canvas.getContext("2d");
      const glow = ctx.createRadialGradient(128, 214, 4, 128, 214, 96);
      glow.addColorStop(0, "rgba(255,255,255,0.72)");
      glow.addColorStop(0.55, "rgba(243,255,252,0.3)");
      glow.addColorStop(1, "rgba(232,250,246,0)");
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.ellipse(128, 214, 94, 54, 0, 0, Math.PI * 2);
      ctx.fill();
      const core = ctx.createLinearGradient(0, 228, 0, 46);
      core.addColorStop(0, "rgba(255,255,255,0.55)");
      core.addColorStop(0.55, "rgba(255,255,255,0.24)");
      core.addColorStop(1, "rgba(255,255,255,0)");
      ctx.fillStyle = core;
      ctx.beginPath();
      ctx.ellipse(128, 146, 46, 102, 0, 0, Math.PI * 2);
      ctx.fill();
      for (let i = 0; i < 34; i += 1) {
        const spread = (Math.random() - 0.5) * 2.05;
        const length = 62 + Math.random() * 146 + (1 - Math.abs(spread)) * 38;
        const drift = spread * 66;
        const startX = 128 + spread * 18 + (Math.random() - 0.5) * 16;
        const startY = 224 - Math.random() * 12;
        const endX = startX + drift * (0.68 + Math.random() * 0.46);
        const endY = startY - length;
        ctx.beginPath();
        ctx.moveTo(startX, startY);
        ctx.quadraticCurveTo(startX + drift * 0.22, startY - length * 0.5, endX, endY);
        ctx.lineWidth = 2 + Math.random() * 9;
        ctx.lineCap = "round";
        ctx.strokeStyle = `rgba(255,255,255,${0.35 + Math.random() * 0.5})`;
        ctx.stroke();
      }
      for (let i = 0; i < 64; i += 1) {
        const a = Math.random() * Math.PI * 2;
        const r = 24 + Math.random() * 104;
        const x = 128 + Math.cos(a) * r * 0.9;
        const y = 190 - Math.random() * 168;
        ctx.beginPath();
        ctx.arc(x, y, 1.2 + Math.random() * 3.4, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${0.4 + Math.random() * 0.5})`;
        ctx.fill();
      }
      burstSpriteTexture = new THREE.CanvasTexture(canvas);
      burstSpriteTexture.colorSpace = THREE.SRGBColorSpace;
      return burstSpriteTexture;
    }

    function softCircleTexture() {
      if (softSpriteTexture) return softSpriteTexture;
      const canvas = document.createElement("canvas");
      canvas.width = 64;
      canvas.height = 64;
      const ctx = canvas.getContext("2d");
      const gradient = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
      gradient.addColorStop(0, "rgba(255,255,255,1)");
      gradient.addColorStop(0.38, "rgba(239,252,249,0.82)");
      gradient.addColorStop(1, "rgba(219,245,239,0)");
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, 64, 64);
      softSpriteTexture = new THREE.CanvasTexture(canvas);
      return softSpriteTexture;
    }

    function disposeSplash() {
      [splashRing, splashRing2, splashFoam, splashBurst].forEach((ring) => {
        if (!ring) return;
        scene.remove(ring);
        ring.geometry?.dispose();
        ring.material.dispose();
      });
      splashRing = null;
      splashRing2 = null;
      splashFoam = null;
      splashBurst = null;
      if (splashPoints) {
        scene.remove(splashPoints);
        splashPoints.geometry.dispose();
        splashPoints.material.dispose();
        splashPoints = null;
      }
      splashVelocities = [];
      splashMist.forEach((sprite) => {
        scene.remove(sprite);
        sprite.material.dispose();
      });
      splashMist = [];
    }

    function preloadFish(id) {
      if (preloadedFish.has(id)) return;
      preloadedFish.add(id);
      const image = new Image();
      image.src = `motion/${id}.png?v=3`;
    }

    function jumpFish(id) {
      if (fishLayer) {
        fishLayer.style.display = "none";
        fishLayer.style.opacity = "0";
      }
      disposeSplash();
      if (!fishLayer) {
        fishLayer = document.createElement("div");
        fishLayer.className = "df-catch-fish";
        fishImg = document.createElement("img");
        fishImg.alt = "";
        fishLayer.appendChild(fishImg);
        stage.appendChild(fishLayer);
      }
      fishImg.src = `motion/${id}.png?v=3`;
      fishLayer.style.display = "block";
      fishLayer.style.opacity = "0";

      const forward = new THREE.Vector3();
      camera.getWorldDirection(forward);
      const viewDir = forward.clone();
      forward.y = 0;
      if (forward.lengthSq() < 0.01) forward.set(0, 0, -1);
      forward.normalize();
      const right = new THREE.Vector3().crossVectors(forward, camera.up).normalize();
      const worldUp = new THREE.Vector3(0, 1, 0);
      const startPoint = castTarget.clone().addScaledVector(right, 1.15).setY(0.08);
      const endPoint = camera.position.clone().addScaledVector(viewDir, 2.0).addScaledVector(right, 0.05);
      endPoint.y = Math.max(endPoint.y, 0.25);
      const controlA = startPoint.clone().addScaledVector(forward, 0.9);
      controlA.addScaledVector(right, 0.2);
      controlA.y = 1.62;
      const controlB = camera.position.clone().addScaledVector(viewDir, 3.0).addScaledVector(worldUp, 0.18).addScaledVector(right, 0.45);

      splashStart = performance.now();
      const ringMaterial = new THREE.MeshBasicMaterial({ color: 0xe9fbf7, transparent: true, opacity: 0.82, side: THREE.DoubleSide, depthWrite: false, depthTest: false });
      splashRing = new THREE.Mesh(new THREE.RingGeometry(0.32, 0.62, 40), ringMaterial);
      splashRing.rotation.x = -Math.PI / 2;
      splashRing.position.copy(startPoint).setY(0.2);
      scene.add(splashRing);
      splashRing2 = new THREE.Mesh(new THREE.RingGeometry(0.22, 0.42, 40), ringMaterial.clone());
      splashRing2.rotation.x = -Math.PI / 2;
      splashRing2.position.copy(startPoint).setY(0.18);
      splashRing2.material.opacity = 0;
      scene.add(splashRing2);
      splashFoam = new THREE.Mesh(new THREE.CircleGeometry(1.05, 40), new THREE.MeshBasicMaterial({
        map: softCircleTexture(), color: 0xf0fffb, transparent: true, opacity: 0.7,
        side: THREE.DoubleSide, depthWrite: false, depthTest: false
      }));
      splashFoam.rotation.x = -Math.PI / 2;
      splashFoam.position.copy(startPoint).setY(0.12);
      splashFoam.renderOrder = 18;
      scene.add(splashFoam);
      splashRing.renderOrder = 20;
      splashRing2.renderOrder = 20;
      splashBurst = new THREE.Sprite(new THREE.SpriteMaterial({
        map: burstTexture(), color: 0xf4fffd, transparent: true,
        opacity: 1, depthWrite: false, depthTest: false
      }));
      splashBurst.position.copy(startPoint);
      splashBurst.position.y = 1.65;
      splashBurst.scale.set(3.3, 3.3, 1);
      splashBurst.userData.baseY = 1.65;
      splashBurst.renderOrder = -1;
      scene.add(splashBurst);

      const count = 112;
      const positions = new Float32Array(count * 3);
      splashVelocities = [];
      for (let i = 0; i < count; i += 1) {
        positions[i * 3] = startPoint.x + (Math.random() - 0.5) * 0.52;
        positions[i * 3 + 1] = 0.16;
        positions[i * 3 + 2] = startPoint.z + (Math.random() - 0.5) * 0.52;
        const angle = Math.random() * Math.PI * 2;
        const column = i % 4 === 0;
        const speed = column ? 0.18 + Math.random() * 0.4 : 0.75 + Math.random() * 2.1;
        const lift = column ? 1.5 + Math.random() * 1.0 : 0.9 + Math.random() * 1.5;
        splashVelocities.push(new THREE.Vector3(
          Math.cos(angle) * speed + forward.x * 0.55,
          lift,
          Math.sin(angle) * speed + forward.z * 0.55
        ));
      }
      const pointGeometry = new THREE.BufferGeometry();
      pointGeometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
      splashPoints = new THREE.Points(pointGeometry, new THREE.PointsMaterial({
        color: 0xf2fbf8, size: 0.5, map: softCircleTexture(), transparent: true,
        opacity: 0.94, depthWrite: false, depthTest: false, sizeAttenuation: true
      }));
      scene.add(splashPoints);

      for (let i = 0; i < 6; i += 1) {
        const mist = new THREE.Sprite(new THREE.SpriteMaterial({
          map: mistTexture(), color: 0xe4fbf7, transparent: true,
          opacity: 0.9, depthWrite: false, depthTest: false
        }));
        const angle = Math.random() * Math.PI * 2;
        mist.position.copy(startPoint);
        mist.position.x += Math.cos(angle) * (0.5 + Math.random() * 1.05);
        mist.position.z += Math.sin(angle) * (0.5 + Math.random() * 1.05);
        mist.position.y = 0.35 + Math.random() * 1.2;
        const size = 2.3 + Math.random() * 1.3;
        mist.scale.set(size, size, 1);
        mist.userData.vy = 0.45 + Math.random() * 0.85;
        scene.add(mist);
        splashMist.push(mist);
      }

      fishAnimation = {
        start: performance.now(), duration: 2600, splashLife: 2700,
        p0: startPoint, p1: controlA, p2: controlB, p3: endPoint
      };
      cameraShake = 0.55;
      bobber.visible = false;
    }

    function resize() {
      const width = Math.max(stage.clientWidth, 1);
      const height = Math.max(stage.clientHeight, 1);
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    }

    let lastWeatherFrame = 0;
    function update(now) {
      if (now - lastRender < 1000 / 30) return;
      const frameDelta = Math.min((now - lastWeatherFrame) / 1000, 0.12);
      lastWeatherFrame = now;
      lastRender = now;
      const t = now / 1000;
      const ox = (state.x - 12) * 4;
      const oz = -(state.y - 15) * 4;
      ocean.position.x = ox;
      ocean.position.z = oz;
      const positions = oceanGeometry.attributes.position;
      for (let i = 0; i < positions.count; i += 1) {
        const x = oceanBase[i * 3] + ox;
        const y = oceanBase[i * 3 + 1] + oz;
        const swell = sceneSea.wave;
        positions.setZ(i, (Math.sin(x * 0.19 + t * 1.5) * 0.34 + Math.cos(y * 0.15 - t * 1.1) * 0.26 + Math.sin((x + y) * 0.09 + t * 0.7) * 0.12) * swell);
      }
      positions.needsUpdate = true;
      if (now - lastNormals > 260) { oceanGeometry.computeVertexNormals(); lastNormals = now; }

      boat.position.set(ox, Math.sin(t * 1.1) * 0.075 * sceneSea.wave, oz);
      boat.rotation.y = -state.heading;
      boat.rotation.z = Math.sin(t * 0.72) * 0.008 * sceneSea.wave;
      boat.rotation.x = Math.sin(t * 0.53) * 0.006 * sceneSea.wave;
      boat.children.forEach((child) => {
        if (child.userData.sail) child.rotation.y = Math.sin(t * 0.8) * 0.04;
        if (child.userData.flag) child.rotation.y = Math.sin(t * 2.4) * 0.18;
        if (child.userData.spray) {
          const swell = 0.5 + Math.sin(t * 3.1 + child.userData.spray) * 0.5;
          child.material.opacity = state.phase === "sailing" ? 0.16 + swell * 0.2 : 0;
          child.scale.set(1 + swell * 0.25, 1 + swell * 0.55, 1);
        }
      });
      land.visible = state.x <= 2.05;
      const playerOffset = new THREE.Vector3(state.player.x, 1.62, state.player.z).applyAxisAngle(new THREE.Vector3(0, 1, 0), -state.heading);
      camera.position.copy(boat.position).add(playerOffset);
      camera.rotation.set(state.viewPitch, -state.heading + state.viewYaw, 0);
      if (cameraShake > 0.001) {
        cameraShake = Math.max(0, cameraShake - frameDelta * 0.85);
        const amp = cameraShake * 0.09;
        camera.position.x += Math.sin(now * 0.09) * amp;
        camera.position.y += Math.cos(now * 0.13) * amp * 0.8;
        camera.rotation.z += Math.sin(now * 0.11) * cameraShake * 0.012;
      }
      const force = state.phase === "reeling" ? reelForce(now) : state.phase === "waiting" ? 4 : 0;
      updateRod(force);
      rodGroup.rotation.z = Math.sin(t * 1.15) * 0.008 - (force / 70) * 0.03;
      rodGroup.position.y = Math.sin(t * 1.4) * 0.004;
      if (reelHandle) reelHandle.rotation.z += (state.phase === "reeling" ? 0.09 + force * 0.004 : 0.004);
      if (reelSpool) reelSpool.rotation.y += state.phase === "reeling" ? 0.12 : 0.015;

      buoys.forEach((buoy) => {
        buoy.position.y = Math.sin(t * 1.4 + buoy.userData.phase) * 0.11;
        buoy.rotation.z = Math.sin(t * 1.1 + buoy.userData.phase) * 0.07;
      });
      foamPatches.forEach((patch) => {
        if (Math.hypot(patch.position.x - ox, patch.position.z - oz) > 150) {
          const angle = Math.random() * Math.PI * 2;
          const radius = 30 + Math.random() * 110;
          patch.position.x = ox + Math.cos(angle) * radius;
          patch.position.z = oz + Math.sin(angle) * radius;
        }
        patch.position.y = 0.028 + Math.sin(t * 0.9 + patch.userData.phase) * 0.02;
        patch.material.opacity = 0.07 + (Math.sin(t * 0.7 + patch.userData.phase) + 1) * 0.05;
      });
      debrisItems.forEach((item) => {
        if (Math.hypot(item.position.x - ox, item.position.z - oz) > 120) {
          const angle = Math.random() * Math.PI * 2;
          const radius = 45 + Math.random() * 70;
          item.position.x = ox + Math.cos(angle) * radius;
          item.position.z = oz + Math.sin(angle) * radius;
        }
        item.position.y = 0.05 + Math.sin(t * 1.3 + item.userData.phase) * 0.035;
        item.rotation.y += item.userData.spin * 0.01;
        item.rotation.z = (item.geometry.type === "ConeGeometry" ? Math.PI / 2 : 0) + Math.sin(t * 1.1 + item.userData.phase) * 0.08;
      });
      waveStreaks.forEach((streak) => {
        if (Math.hypot(streak.position.x - ox, streak.position.z - oz) > 130) {
          const angle = Math.random() * Math.PI * 2;
          const radius = 20 + Math.random() * 105;
          streak.position.x = ox + Math.cos(angle) * radius;
          streak.position.z = oz + Math.sin(angle) * radius;
        }
        streak.position.y = 0.032 + Math.sin(t * 1.2 + streak.userData.phase) * 0.018;
        streak.material.opacity = 0.12 + (Math.sin(t * 1.6 + streak.userData.phase) + 1) * 0.07;
        streak.rotation.z += 0.0015;
      });
      wakeTimer += 16;
      if (wakeTimer > 110) {
        wakeTimer = 0;
        if (state.phase === "sailing") {
          wakeHistory.unshift({ x: boat.position.x, z: boat.position.z });
          if (wakeHistory.length > 16) wakeHistory.pop();
        }
      }
      wakeTrail.forEach((quad, index) => {
        const point = wakeHistory[index];
        if (!point) { quad.visible = false; return; }
        quad.visible = true;
        quad.position.set(point.x, 0.045, point.z);
        const scale = 0.7 + index * 0.22;
        quad.scale.set(scale, scale * 1.7, 1);
        quad.material.opacity = Math.max(0, 0.26 - index * 0.016);
        quad.rotation.z = Math.sin(t * 0.6 + index) * 0.18;
      });

      if (state.phase === "waiting" || state.phase === "reeling") {
        if (castAnimation) {
          const progress = clamp((now - castAnimation.start) / 900, 0, 1);
          bobber.position.lerpVectors(castAnimation.from, castTarget, progress);
          bobber.position.y += Math.sin(progress * Math.PI) * 2.1;
          if (progress >= 1) castAnimation = null;
        } else {
          bobber.position.copy(castTarget);
          bobber.position.y = 0.06 + Math.sin(t * 2.4) * 0.045;
          if (state.phase === "reeling") bobber.position.y -= 0.12;
        }
        const start = camera.localToWorld(rodTipLocal.clone());
        const end = bobber.position;
        const attribute = lineGeometry.attributes.position;
        for (let i = 0; i < 25; i += 1) {
          const p = i / 24;
          const point = start.clone().lerp(end, p);
          point.y -= Math.sin(p * Math.PI) * (state.phase === "reeling" ? 0.12 : 0.55);
          attribute.setXYZ(i, point.x, point.y, point.z);
        }
        attribute.needsUpdate = true;
      }
      if (fishAnimation) {
        const elapsed = now - fishAnimation.start;
        const progress = clamp(elapsed / fishAnimation.duration, 0, 1);
        const travel = Math.min(progress / 0.86, 1);
        const u = 1 - travel;
        const { p0, p1, p2, p3 } = fishAnimation;
        const fishPos = new THREE.Vector3(
          u * u * u * p0.x + 3 * u * u * travel * p1.x + 3 * u * travel * travel * p2.x + travel * travel * travel * p3.x,
          u * u * u * p0.y + 3 * u * u * travel * p1.y + 3 * u * travel * travel * p2.y + travel * travel * travel * p3.y,
          u * u * u * p0.z + 3 * u * u * travel * p1.z + 3 * u * travel * travel * p2.z + travel * travel * travel * p3.z
        );
        const ndc = fishPos.clone().project(camera);
        const camRight = new THREE.Vector3().setFromMatrixColumn(camera.matrixWorld, 0);
        const edge = fishPos.clone().addScaledVector(camRight, 0.85).project(camera);
        const widthPx = Math.abs(edge.x - ndc.x) * Math.max(stage.clientWidth, 1);
        const left = (ndc.x * 0.5 + 0.5) * stage.clientWidth;
        const top = (-ndc.y * 0.5 + 0.5) * stage.clientHeight;
        const roll = -0.22 + Math.sin(progress * Math.PI) * 0.42;
        const turn = 1 - 0.07 * Math.abs(Math.sin(progress * Math.PI * 4)) * (1 - progress);
        const yaw = Math.sin(progress * Math.PI * 3) * 9 * (1 - progress);
        const opacity = progress < 0.92 ? 1 : Math.max(0, 1 - (progress - 0.92) / 0.08);
        if (fishLayer && fishImg) {
          if (progress >= 1 || ndc.z > 1) {
            fishLayer.style.display = "none";
          } else {
            fishLayer.style.display = "block";
            fishLayer.style.width = `${Math.max(widthPx, 8)}px`;
            fishLayer.style.transform = `translate3d(${left}px, ${top}px, 0) translate(-50%, -50%) perspective(900px) rotate(${(roll + camera.rotation.z) * (180 / Math.PI)}deg) rotateY(${yaw}deg) scale(${turn}, 1)`;
            fishLayer.style.opacity = String(opacity);
          }
        }

        const splashElapsed = (now - splashStart) / 1000;
        if (splashRing) {
          const ringProgress = clamp(splashElapsed / 0.62, 0, 1);
          splashRing.visible = ringProgress < 1;
          splashRing.scale.setScalar(1 + ringProgress * 7.5);
          splashRing.material.opacity = 0.68 * (1 - ringProgress);
        }
        if (splashBurst) {
          const burstProgress = clamp(splashElapsed / 0.95, 0, 1);
          splashBurst.visible = burstProgress < 1;
          const burstScale = 3.3 * (1 + burstProgress * 0.4);
          splashBurst.scale.set(burstScale, burstScale, 1);
          splashBurst.position.y = splashBurst.userData.baseY + burstProgress * 0.35;
          splashBurst.material.opacity = Math.pow(1 - burstProgress, 1.35);
        }
        if (splashFoam) {
          const foamProgress = clamp(splashElapsed / 0.95, 0, 1);
          splashFoam.visible = foamProgress < 1;
          splashFoam.scale.setScalar(1 + foamProgress * 2.6);
          splashFoam.material.opacity = 0.68 * (1 - foamProgress);
        }
        if (splashRing2) {
          const ringProgress2 = clamp((splashElapsed - 0.13) / 0.72, 0, 1);
          splashRing2.visible = ringProgress2 > 0 && ringProgress2 < 1;
          splashRing2.scale.setScalar(1 + ringProgress2 * 10.5);
          splashRing2.material.opacity = 0.46 * (1 - ringProgress2);
        }
        if (splashPoints) {
          const positions = splashPoints.geometry.attributes.position.array;
          for (let i = 0; i < splashVelocities.length; i += 1) {
            const velocity = splashVelocities[i];
            positions[i * 3] += velocity.x * 0.025;
            positions[i * 3 + 1] += velocity.y * 0.025;
            positions[i * 3 + 2] += velocity.z * 0.025;
            velocity.y -= 7.2 * 0.025;
            if (positions[i * 3 + 1] < 0.05) {
              positions[i * 3 + 1] = 0.05;
              velocity.set(0, 0, 0);
            }
          }
          splashPoints.geometry.attributes.position.needsUpdate = true;
          splashPoints.material.opacity = 0.92 * (1 - clamp(splashElapsed / 1.15, 0, 1));
          splashPoints.visible = splashElapsed < 1.15;
        }
        splashMist.forEach((mist) => {
          mist.position.y += mist.userData.vy * 0.025;
          const next = mist.scale.x + 0.035;
          mist.scale.set(next, next, 1);
          mist.material.opacity = Math.max(0, 0.9 * (1 - splashElapsed / 1.1));
          mist.visible = splashElapsed < 1.1;
        });
        if (elapsed > fishAnimation.splashLife) {
          if (fishLayer) fishLayer.style.display = "none";
          disposeSplash();
          fishAnimation = null;
        }
      }

      const hour = (state.minutes % 1440) / 60;
      const solar = Math.sin((hour - 6) / 12 * Math.PI);
      const daylight = clamp((solar + 0.18) / 0.52, 0, 1);
      const sky = new THREE.Color(sceneSea.nightSky).lerp(new THREE.Color(sceneSea.daySky), daylight);
      const twilight = clamp(1 - Math.abs(solar) / 0.32, 0, 1) * (hour > 5 && hour < 19 ? 1 : 0);
      sky.lerp(new THREE.Color(0xc78368), twilight * 0.48);
      scene.background.copy(sky);
      scene.fog.color.copy(sky);
      const weatherLight = sceneSea.weather === "storm" ? 0.62 : sceneSea.weather === "mist" ? 0.55 : 1;
      hemi.intensity = (0.35 + daylight * 1.55) * weatherLight;
      sun.intensity = (0.12 + daylight * 2.35) * (sceneSea.weather === "storm" ? 0.28 : sceneSea.weather === "mist" ? 0.34 : 1.08);
      sun.color.set(twilight > 0.25 ? 0xffc28d : 0xfff1cf);
      if (sceneSea.sunHigh) {
        sun.position.set(2, 96, -6);
      } else {
        const angle = (hour - 6) / 12 * Math.PI;
        sun.position.set(Math.cos(angle) * 65, Math.max(4, Math.sin(angle) * 70), -30);
      }
      updateWeather(t, frameDelta, ox, oz, daylight);
      oceanMaterial.color.set(sceneSea.seaNight).lerp(new THREE.Color(sceneSea.seaDay), daylight);
      renderer.render(scene, camera);
    }

    function setSea(index) {
      sceneSea = SEAS[index] || SEAS[0];
      stage.dataset.weather = sceneSea.weather;
      scene.fog.density = sceneSea.fog;
      oceanMaterial.color.set(sceneSea.seaDay);
      scene.background.set(sceneSea.daySky);
      rain.visible = sceneSea.rain > 0;
      if (!sceneSea.lightning) { bolt.visible = false; flash = 0; const flashLayer = $("#df-lightning-flash"); if (flashLayer) flashLayer.style.opacity = "0"; }
      nextFlash = 2.4;
    }
    buildRod();
    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(stage);
    return { update, resize, buildRod, cast, clearCast, jumpFish, preloadFish, setSea };
  }

  function buildBoat(THREE) {
    const group = new THREE.Group();
    const outline = [[0, -3.25], [1.08, -1.95], [1.22, 1.95], [0.78, 2.65], [-0.78, 2.65], [-1.22, 1.95], [-1.08, -1.95]];
    const positions = [];
    outline.forEach(([x, z]) => positions.push(x, 0.22, z));
    outline.forEach(([x, z]) => positions.push(x * 0.62, -0.58, z * 0.88));
    const indices = [];
    for (let i = 0; i < outline.length; i += 1) {
      const next = (i + 1) % outline.length;
      indices.push(i, next, i + 7, next, next + 7, i + 7);
    }
    indices.push(0, 1, 2, 0, 2, 3, 0, 3, 4, 0, 4, 5, 0, 5, 6);
    const hullGeometry = new THREE.BufferGeometry();
    hullGeometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
    hullGeometry.setIndex(indices);
    hullGeometry.computeVertexNormals();
    const hull = new THREE.Mesh(hullGeometry, new THREE.MeshStandardMaterial({ color: 0x65412b, roughness: 0.72, metalness: 0.04, side: THREE.DoubleSide }));
    hull.castShadow = true;
    group.add(hull);
    const deckShape = new THREE.Shape();
    outline.forEach(([x, z], index) => index ? deckShape.lineTo(x * 0.91, z * 0.94) : deckShape.moveTo(x * 0.91, z * 0.94));
    deckShape.closePath();
    const deck = new THREE.Mesh(new THREE.ShapeGeometry(deckShape), new THREE.MeshStandardMaterial({ color: 0xb28a58, roughness: 0.82, side: THREE.DoubleSide }));
    deck.rotation.x = Math.PI / 2;
    deck.position.y = 0.235;
    deck.receiveShadow = true;
    group.add(deck);
    for (let z = -2; z <= 2; z += 0.42) {
      const plank = new THREE.Mesh(new THREE.BoxGeometry(1.85, 0.015, 0.022), new THREE.MeshStandardMaterial({ color: 0x745334, roughness: 0.85 }));
      plank.position.set(0, 0.25, z);
      group.add(plank);
    }
    const railMaterial = new THREE.MeshStandardMaterial({ color: 0x4e3425, roughness: 0.62 });
    const railPoints = outline.map(([x, z]) => new THREE.Vector3(x * 0.94, 0.88, z * 0.96));
    for (let i = 0; i < railPoints.length; i += 1) {
      const a = railPoints[i];
      const b = railPoints[(i + 1) % railPoints.length];
      const rail = new THREE.Mesh(new THREE.CylinderGeometry(0.027, 0.027, 1, 7), railMaterial);
      setCylinderBetween(THREE, rail, a, b);
      group.add(rail);
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.04, 0.64, 7), railMaterial);
      post.position.set(a.x, 0.56, a.z);
      group.add(post);
    }
    const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.1, 5.2, 12), new THREE.MeshStandardMaterial({ color: 0x5b3c25, roughness: 0.7 }));
    mast.position.set(0, 2.82, -0.9);
    mast.castShadow = true;
    group.add(mast);
    const sailGeometry = new THREE.BufferGeometry();
    sailGeometry.setAttribute("position", new THREE.Float32BufferAttribute([
      0.08, 5.22, -0.9, 0.08, 2.9, -0.9, 1.8, 2.9, -0.9, 0.62, 3.78, -0.58
    ], 3));
    sailGeometry.setIndex([0, 1, 3, 1, 2, 3, 2, 0, 3]);
    sailGeometry.computeVertexNormals();
    const sail = new THREE.Mesh(sailGeometry, new THREE.MeshStandardMaterial({ color: 0xd8c79b, roughness: 0.92, side: THREE.DoubleSide, emissive: 0x4a3c22, emissiveIntensity: 0.32 }));
    sail.userData.sail = true;
    group.add(sail);
    const stripe = new THREE.Mesh(new THREE.BoxGeometry(0.035, 1.85, 0.035), railMaterial);
    stripe.position.set(0.95, 3.78, -0.9);
    stripe.rotation.z = -0.56;
    group.add(stripe);
    const flagGeometry = new THREE.BufferGeometry();
    flagGeometry.setAttribute("position", new THREE.Float32BufferAttribute([0, 5.36, -0.9, 0, 4.94, -0.9, 0.62, 5.08, -0.82, 1.0, 5.14, -0.88], 3));
    flagGeometry.setIndex([0, 1, 2, 0, 2, 3]);
    flagGeometry.computeVertexNormals();
    const flag = new THREE.Mesh(flagGeometry, new THREE.MeshStandardMaterial({ color: 0x9c392c, side: THREE.DoubleSide }));
    flag.userData.flag = true;
    group.add(flag);

    const cabin = new THREE.Mesh(new THREE.BoxGeometry(1.12, 0.52, 0.92), new THREE.MeshStandardMaterial({ color: 0x8a6742, roughness: 0.78 }));
    cabin.position.set(0, 0.52, 1.52);
    group.add(cabin);
    const cabinRoof = new THREE.Mesh(new THREE.BoxGeometry(1.26, 0.07, 1.05), new THREE.MeshStandardMaterial({ color: 0x5f4229, roughness: 0.8 }));
    cabinRoof.position.set(0, 0.8, 1.52);
    group.add(cabinRoof);
    [-0.34, 0.34].forEach((x) => {
      const window = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.18, 0.02), new THREE.MeshStandardMaterial({ color: 0x2c3a38, roughness: 0.3, metalness: 0.4 }));
      window.position.set(x, 0.58, 1.06);
      group.add(window);
    });
    [-0.55, 0.62].forEach((z) => {
      const thwart = new THREE.Mesh(new THREE.BoxGeometry(1.62, 0.055, 0.2), new THREE.MeshStandardMaterial({ color: 0xa37c4c, roughness: 0.8 }));
      thwart.position.set(0, 0.5, z);
      group.add(thwart);
    });
    const capCurve = new THREE.CatmullRomCurve3(railPoints.map((point) => point.clone().setY(0.88)), true);
    const gunwale = new THREE.Mesh(new THREE.TubeGeometry(capCurve, 48, 0.036, 6, true), new THREE.MeshStandardMaterial({ color: 0x6b452b, roughness: 0.5, metalness: 0.12 }));
    group.add(gunwale);
    const bowsprit = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.06, 1.5, 8), new THREE.MeshStandardMaterial({ color: 0x5b3c25, roughness: 0.7 }));
    bowsprit.position.set(0, 0.86, -3.5);
    bowsprit.rotation.x = 0.16;
    group.add(bowsprit);
    const rigGeometry = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(0, 5.18, -0.9), new THREE.Vector3(0, 0.9, -3.1),
      new THREE.Vector3(0, 5.18, -0.9), new THREE.Vector3(0, 0.92, 2.5),
      new THREE.Vector3(0, 4.6, -0.9), new THREE.Vector3(1.05, 0.86, 0.15),
      new THREE.Vector3(0, 4.6, -0.9), new THREE.Vector3(-1.05, 0.86, 0.15)
    ]);
    group.add(new THREE.LineSegments(rigGeometry, new THREE.LineBasicMaterial({ color: 0x3b2c1e, transparent: true, opacity: 0.75 })));
    const lantern = new THREE.Mesh(new THREE.SphereGeometry(0.11, 10, 8), new THREE.MeshStandardMaterial({ color: 0xffcf87, emissive: 0xffb457, emissiveIntensity: 1.4, roughness: 0.4 }));
    lantern.position.set(0, 1.16, 2.3);
    group.add(lantern);
    [-0.62, 0.62].forEach((x) => {
      const oar = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.026, 2.3, 7), new THREE.MeshStandardMaterial({ color: 0x8a6a44, roughness: 0.8 }));
      oar.position.set(x, 0.42, -0.15);
      oar.rotation.set(Math.PI / 2, 0, 0.16 * Math.sign(x));
      group.add(oar);
    });
    const sprayMaterial = new THREE.MeshBasicMaterial({ color: 0xf3fbf6, transparent: true, opacity: 0, depthWrite: false });
    [-1, 1].forEach((side) => {
      const spray = new THREE.Mesh(new THREE.PlaneGeometry(0.6, 2.1), sprayMaterial.clone());
      spray.rotation.x = -Math.PI / 2;
      spray.rotation.z = side * 0.2;
      spray.position.set(side * 1.28, 0.22, 0.55);
      spray.scale.set(0.4, 1.15, 1);
      spray.userData.spray = side;
      group.add(spray);
    });
    return group;
  }

  function buildLand(THREE) {
    const group = new THREE.Group();
    const sand = new THREE.Mesh(new THREE.PlaneGeometry(18, 240, 1, 1), new THREE.MeshStandardMaterial({ color: 0xd9c38e, roughness: 1 }));
    sand.rotation.x = -Math.PI / 2;
    sand.position.set(-57, -0.03, 0);
    group.add(sand);
    const grass = new THREE.Mesh(new THREE.PlaneGeometry(80, 240), new THREE.MeshStandardMaterial({ color: 0x728568, roughness: 1 }));
    grass.rotation.x = -Math.PI / 2;
    grass.position.set(-105, 0.02, 0);
    group.add(grass);
    for (let i = 0; i < 18; i += 1) {
      const dune = new THREE.Mesh(new THREE.ConeGeometry(2 + (i % 3), 1.3 + (i % 2), 7), new THREE.MeshStandardMaterial({ color: i % 2 ? 0xc9b17c : 0xd7c18b, roughness: 1 }));
      dune.position.set(-55 - (i % 4) * 3, 0.3, -75 + i * 9);
      group.add(dune);
    }
    group.visible = false;
    return group;
  }

  function setCylinderBetween(THREE, mesh, a, b) {
    const direction = b.clone().sub(a);
    mesh.position.copy(a).add(b).multiplyScalar(0.5);
    mesh.scale.set(1, direction.length(), 1);
    mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), direction.normalize());
  }

  function startLoop() {
    if (!isActive() || animationFrame) return;
    lastFrame = performance.now();
    animationFrame = requestAnimationFrame(frame);
  }
  function stopLoop() {
    if (animationFrame) cancelAnimationFrame(animationFrame);
    animationFrame = 0;
    heldKeys.clear();
    state.reel.down = false;
  }
  function frame(now) {
    animationFrame = 0;
    if (!isActive()) return;
    const dt = Math.min((now - lastFrame) / 1000, 0.08);
    lastFrame = now;
    if (state.entered) {
      state.minutes += dt * 3;
      updateMovement(dt);
      updateFishing(now);
      updateChallenge(now);
    }
    engine?.update(now);
    if (now - lastUIUpdate > 90) { updateUI(now); lastUIUpdate = now; }
    animationFrame = requestAnimationFrame(frame);
  }

  /* 移动方向以当前视角为“前”，后/左/右随之实时定义，而非固定以船头为前 */
  function viewAxes() {
    const yaw = -state.heading + state.viewYaw;
    const worldX = -Math.sin(yaw);
    const worldZ = -Math.cos(yaw);
    const cos = Math.cos(state.heading);
    const sin = Math.sin(state.heading);
    const forwardX = worldX * cos + worldZ * sin;
    const forwardZ = -worldX * sin + worldZ * cos;
    return { forwardX, forwardZ, rightX: -forwardZ, rightZ: forwardX };
  }

  function updateMovement(dt) {
    if (state.phase !== "sailing") return;
    let side = (heldKeys.has("ArrowRight") ? 1 : 0) - (heldKeys.has("ArrowLeft") ? 1 : 0);
    let ahead = (heldKeys.has("ArrowUp") ? 1 : 0) - (heldKeys.has("ArrowDown") ? 1 : 0);
    if (side || ahead) {
      const axes = viewAxes();
      const norm = Math.hypot(side, ahead);
      side /= norm; ahead /= norm;
      state.player.x += (axes.forwardX * ahead + axes.rightX * side) * dt * 1.45;
      state.player.z += (axes.forwardZ * ahead + axes.rightZ * side) * dt * 1.45;
      clampPlayer();
    }
    if (heldKeys.has("KeyR")) state.heading += dt * 0.72;
    if (heldKeys.has("KeyL")) state.heading -= dt * 0.72;
    state.heading = (state.heading + Math.PI * 2) % (Math.PI * 2);
    const drive = (heldKeys.has("KeyS") ? 1 : 0) - (heldKeys.has("KeyK") ? 1 : 0);
    if (drive) {
      const distance = 0.25 * dt * drive;
      const oldX = state.x;
      const oldY = state.y;
      state.x = clamp(state.x + Math.sin(state.heading) * distance, 0, 30);
      state.y = clamp(state.y + Math.cos(state.heading) * distance, 0, 30);
      if ((state.x === 0 || state.x === 30 || state.y === 0 || state.y === 30) && (oldX !== state.x || oldY !== state.y) && performance.now() - state.boundaryToastAt > 2600) {
        toast(t("已到达所规定垂钓区域边界，请折返"));
        state.boundaryToastAt = performance.now();
      }
    }
    state.nearEdge = detectEdge();
  }

  function nudgePlayer(code) {
    if (state.phase !== "sailing") return;
    const ahead = { ArrowUp: 1, ArrowDown: -1 }[code] || 0;
    const side = { ArrowRight: 1, ArrowLeft: -1 }[code] || 0;
    if (!ahead && !side) return;
    const axes = viewAxes();
    state.player.x += (axes.forwardX * ahead + axes.rightX * side) * 0.14;
    state.player.z += (axes.forwardZ * ahead + axes.rightZ * side) * 0.14;
    clampPlayer();
  }

  function clampPlayer() {
    state.player.z = clamp(state.player.z, -2.25, 2.2);
    const bowFactor = state.player.z < -1.55 ? clamp((state.player.z + 2.25) / 0.7, 0.35, 1) : 1;
    const maxX = 0.91 * bowFactor;
    state.player.x = clamp(state.player.x, -maxX, maxX);
    state.nearEdge = detectEdge();
  }
  function detectEdge() {
    const bowFactor = state.player.z < -1.55 ? clamp((state.player.z + 2.25) / 0.7, 0.35, 1) : 1;
    return Math.abs(state.player.x) >= 0.91 * bowFactor - 0.055 || state.player.z <= -2.19 || state.player.z >= 2.14;
  }

  function environmentMatches(fish) {
    if (!fish) return false;
    const temp = temperatureNow();
    const depth = depthNow();
    return temp >= fish.temp[0] && temp <= fish.temp[1] && depth >= fish.depth[0] && depth <= fish.depth[1];
  }

  /* 条件一旦满足即锁定咬钩时刻：此后水温、水深变化不再中断本次等待 */
  function updateFishing(now) {
    if (state.phase !== "waiting") return;
    const fish = currentTarget();
    if (!fish) return;
    if (!state.biteAt) {
      if (!environmentMatches(fish)) return;
      const midpoint = (fish.depth[0] + fish.depth[1]) / 2;
      const halfRange = (fish.depth[1] - fish.depth[0]) / 2;
      const distance = halfRange ? Math.abs(depthNow() - midpoint) / halfRange : 0;
      const waitSeconds = 10 + clamp(distance, 0, 1) * 20;
      state.eligibleSince = now;
      state.biteAt = now + waitSeconds * 1000;
    }
    if (now >= state.biteAt) beginBite(now);
  }

  function beginBite(now) {
    const biting = currentTarget();
    const fish = currentTarget();
    if (!fish) return;
    engine?.preloadFish(fish.id);
    state.phase = "reeling";
    state.eligibleSince = null;
    state.biteAt = null;
    resetReel();
    state.challenge = { fishId: fish.id, start: now, nextSample: now + 1000, samples: [], stageIndex: -1, streak: 0, stageDone: false };
    toast(t("猎物已上钩：{name}！请按提示收杆", { name: fishName(fish) }));
    updateUI(now);
  }

  /* 力度换算按设计说明：每秒 a 次点击对应 10a N（≤50N）；持续按住视为 60N 以上 */
  function resetReel() {
    state.reel.times = [];
    state.reel.down = false;
    state.reel.downAt = 0;
    state.reel.holdSince = 0;
    state.reel.ignoreClick = false;
  }

  function reelForce(now) {
    const reel = state.reel;
    if (reel.down && now - reel.holdSince >= 800) return 62;
    reel.times = reel.times.filter((time) => now - time < 1000);
    return Math.min(reel.times.length * 10, 50);
  }

  function stageForSecond(fish, second) {
    let elapsed = 0;
    for (let index = 0; index < fish.stages.length; index += 1) {
      const stage = fish.stages[index];
      const start = elapsed;
      elapsed += stage.duration;
      if (second <= elapsed) return { stage, index, start, end: elapsed };
    }
    return null;
  }

  function updateChallenge(now) {
    const challenge = state.challenge;
    if (state.phase !== "reeling" || !challenge) return;
    const fish = speciesById(challenge.fishId);
    while (state.phase === "reeling" && now >= challenge.nextSample) {
      const force = reelForce(challenge.nextSample);
      challenge.samples.push(force);
      challenge.nextSample += 1000;
      applyForceSample(fish, force);
    }
  }

  function applyForceSample(fish, force) {
    const challenge = state.challenge;
    if (!challenge || state.phase !== "reeling") return;
    const second = challenge.samples.length;
    const info = stageForSecond(fish, second);
    if (!info) { failCatch("operation"); return; }
    if (challenge.stageIndex !== info.index) {
      challenge.stageIndex = info.index;
      challenge.streak = 0;
      challenge.stageDone = false;
    }
    if (!challenge.stageDone) {
      challenge.streak = force >= info.stage.min && force <= info.stage.max ? challenge.streak + 1 : 0;
      if (challenge.streak >= info.stage.need) {
        challenge.stageDone = true;
        if (info.index === fish.stages.length - 1) { completeCatch(); return; }
      }
    }
    if (second === info.end && !challenge.stageDone) failCatch("operation");
  }

  function completeCatch() {
    const fish = currentTarget();
    if (!fish) return;
    const equipmentCorrect = fish.rod === state.rod && fish.baits.includes(state.bait);
    if (!equipmentCorrect && Math.random() < 0.45) { failCatch("equipment"); return; }
    if (!state.caught.includes(fish.id)) state.caught.push(fish.id);
    if (seaDone(state.sea)) state.ticketDates[state.sea] = Date.now();
    state.phase = "result";
    state.challenge = null;
    state.reel.down = false;
    state.lastResult = { success: true, fishId: fish.id, next: currentTarget()?.name || null };
    state.resultShown = false;
    engine?.jumpFish(fish.id);
    renderFishList();
    updateSeaChrome();
    clearTimeout(resultTimer);
    resultTimer = setTimeout(() => { if (isActive() && state.phase === "result") showStoredResult(); }, 3000);
    updateUI(performance.now());
  }

  function failCatch(reason) {
    const fish = currentTarget();
    if (!fish) return;
    state.phase = "result";
    state.challenge = null;
    state.reel.down = false;
    state.lastResult = { success: false, reason, fishId: fish.id };
    state.resultShown = false;
    engine?.clearCast();
    showStoredResult();
  }

  function showStoredResult() {
    if (!state.lastResult) return;
    state.resultShown = true;
    openModal("result", state.lastResult);
  }

  function castLine() {
    if (!state.entered || state.phase !== "sailing") return;
    const fish = currentTarget();
    if (!fish) { toast(t("{sea}六种鱼已完成捕获；可查看垂钓之王金奖券", { sea: t(currentSea().name) })); return; }
    if (!state.nearEdge || !state.bait || !state.rod) {
      toast(t("距离过远或装备未选，您需要带好装备移动至紧贴船沿方能抛竿"));
      return;
    }
    state.phase = "waiting";
    state.waitStarted = performance.now();
    state.eligibleSince = null;
    state.biteAt = null;
    state.challenge = null;
    engine?.preloadFish(fish.id);
    engine?.cast(performance.now());
    toast(t("已抛竿。目标：{name}；方向键与船行控制已锁定", { name: fishName(fish) }));
    updateUI(performance.now());
  }

  function resetCast() {
    if (state.phase !== "waiting") return;
    state.phase = "sailing";
    state.eligibleSince = null;
    state.biteAt = null;
    state.waitStarted = null;
    engine?.clearCast();
    toast(t("已起杆，位置与航行控制解除锁定"));
    updateUI(performance.now());
  }

  function continueFromResult() {
    clearTimeout(resultTimer);
    closeModal();
    state.phase = state.entered ? "sailing" : "menu";
    state.lastResult = null;
    state.resultShown = false;
    state.eligibleSince = null;
    state.biteAt = null;
    state.waitStarted = null;
    resetReel();
    engine?.clearCast();
    updateUI(performance.now());
  }

  function retryCatch() {
    clearTimeout(resultTimer);
    closeModal();
    state.phase = "sailing";
    state.lastResult = null;
    state.resultShown = false;
    resetReel();
    engine?.clearCast();
    updateUI(performance.now());
    if (state.nearEdge && state.bait && state.rod && currentTarget()) castLine();
    else toast(t("已回到船沿，补齐饵料与钓竿后即可再抛竿"));
  }

  function resetSession() {
    clearTimeout(resultTimer);
    closeModal();
    Object.assign(state, {
      entered: false, phase: "menu", sea: 0, x: 12, y: 15, minutes: 480, heading: 0,
      viewYaw: 0, viewPitch: -0.04, nearEdge: false, bait: null, rod: null,
      caughtBySea: [[], [], [], []], modal: null, logId: 36, eligibleSince: null, biteAt: null, waitStarted: null,
      challenge: null, lastResult: null, resultShown: false, boundaryToastAt: 0, ticketName: "", ticketData: "", ticketSea: 0, ticketDates: [0, 0, 0, 0]
    });
    state.caught = state.caughtBySea[0];
    FISH = SEA_FISH[0];
    state.player = { x: 0, z: 1.1 };
    resetReel();
    heldKeys.clear();
    engine?.clearCast();
    engine?.buildRod();
    engine?.setSea(0);
    $("#df-launch").hidden = false;
    updateSeaChrome();
    renderFishList();
    updateUI(performance.now());
    toast(t("已重新开始；原有静态垂钓数据未受影响"));
  }

  function toast(message) {
    const element = $("#df-toast");
    element.textContent = message;
    element.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { element.hidden = true; }, 3300);
  }

  function updateUI(now = performance.now()) {
    const fish = currentTarget();
    const temp = temperatureNow();
    const depth = depthNow();
    const degree = Math.round(state.heading * 180 / Math.PI) % 360;
    $("#df-tool-water").textContent = `${temp.toFixed(1)} °C`;
    $("#df-tool-direction").textContent = `${t(directionName())} ${degree}°`;
    $("#df-tool-wind").textContent = t("南风 · 3级");
    $("#df-tool-time").textContent = t("第{day}日 {time}", { day: Math.floor(state.minutes / 1440) + 1, time: formatTime() });
    $("#df-tool-depth").textContent = `${depth.toFixed(1)} m`;
    $("#df-tool-map").textContent = `${state.x.toFixed(1)}, ${state.y.toFixed(1)} km`;
    $("#df-tool-log").textContent = t("{count} / {total} 已捕获", { count: state.caught.length, total: FISH.length });
    $("#df-tool-bait").textContent = state.bait ? t(state.bait) : t("未选择");
    $("#df-tool-rod").textContent = state.rod ? t(state.rod) : t("未选择");
    $("#df-tool-radar").textContent = fish ? fishName(fish) : t("{sea}完成", { sea: t(currentSea().name) });
    $("#df-current-target").textContent = fish ? fishName(fish) : t("{sea}已完成", { sea: t(currentSea().name) });
    $("#df-selected-bait").textContent = state.bait ? t(state.bait) : t("未选饵料");
    $("#df-selected-rod").textContent = state.rod ? t(state.rod) : t("未选钓竿");
    $$('[data-coordinates]').forEach((element) => { element.textContent = `X ${state.x.toFixed(1)} · Y ${state.y.toFixed(1)}`; });
    $$('[data-map-boat]').forEach((element) => { element.style.left = `${state.x / 30 * 100}%`; element.style.top = `${(1 - state.y / 30) * 100}%`; });
    $$('[data-depth-fill]').forEach((element) => { element.style.width = `${depth}%`; });
    $$('[data-live="temp"]').forEach((element) => { element.textContent = `${temp.toFixed(1)} °C`; });
    $$('[data-live="time"]').forEach((element) => { element.textContent = formatTime(); });
    $$('[data-live="depth"]').forEach((element) => { element.textContent = `${depth.toFixed(1)} m`; });
    $$('[data-live="heading"]').forEach((element) => { element.textContent = `${t(directionName())} · ${degree}°`; });
    const needle = $('[data-live="needle"]');
    if (needle) needle.style.transform = `rotate(${degree}deg)`;
    const profileBoat = $('[data-live="profile-boat"]');
    if (profileBoat) {
      const left = 46, top = 44;
      const px = left + clamp(state.x / 30, 0, 1) * 254;
      const py = top + clamp(depth / currentSea().depthSpan, 0, 1) * 116;
      profileBoat.setAttribute("transform", `translate(${px.toFixed(1)} ${top})`);
      const profileLine = $('[data-live="profile-line"]');
      if (profileLine) { profileLine.setAttribute("x1", px.toFixed(1)); profileLine.setAttribute("x2", px.toFixed(1)); profileLine.setAttribute("y2", py.toFixed(1)); }
      const dot = $('[data-live="profile-depth-dot"]');
      if (dot) { dot.setAttribute("cx", px.toFixed(1)); dot.setAttribute("cy", py.toFixed(1)); }
      const halo = $('[data-live="profile-depth-halo"]');
      if (halo) { halo.setAttribute("cx", px.toFixed(1)); halo.setAttribute("cy", py.toFixed(1)); }
      const depthLabel = $('[data-live="profile-depth-label"]');
      if (depthLabel) {
        depthLabel.setAttribute("x", (px > 210 ? px - 14 : px + 14).toFixed(1));
        depthLabel.setAttribute("y", (py + 3).toFixed(1));
        depthLabel.setAttribute("text-anchor", px > 210 ? "end" : "start");
        depthLabel.textContent = `${depth.toFixed(0)}m`;
      }
    }

    const canCast = state.phase === "sailing" && state.nearEdge && state.bait && state.rod && fish;
    const castButton = $("#df-cast-button");
    castButton.setAttribute("aria-disabled", String(!canCast));
    castButton.style.opacity = state.phase === "sailing" && !canCast ? "0.58" : "1";
    castButton.disabled = state.phase !== "sailing";
    $("#df-reel-button").disabled = state.phase !== "reeling";
    $("#df-reel-button").classList.toggle("is-reeling", state.phase === "reeling");
    $("#df-reset-cast-button").disabled = state.phase !== "waiting";
    const hint = $("#df-cast-hint");
    if (state.phase === "waiting") hint.textContent = state.biteAt ? t("咬钩时刻已确定，等待期间水温与水深变化不会中断本次垂钓；起杆重钓可解除锁定。") : t("水温或水深尚未满足，鱼不会咬钩；请起杆后调整船位或时间。");
    else if (state.phase === "reeling") hint.textContent = t("猎物已上钩，自动计时中；点击或按住收杆键控制力度。");
    else if (!fish) hint.textContent = t("{sea}六种鱼已全部捕获；可查看垂钓之王金奖券。", { sea: t(currentSea().name) });
    else hint.textContent = state.nearEdge ? t("已贴船沿。确认装备后可抛竿；拖动画面试转视角。") : t("方向键移动至船沿，选好饵料与钓竿后抛竿；拖动画面试转视角。");

    const status = $("#df-status");
    status.classList.toggle("is-bite", state.phase === "reeling");
    if (!state.entered) status.textContent = t("请选择{sea}登船", { sea: t(currentSea().name) });
    else if (state.phase === "waiting") {
      if (state.biteAt) status.textContent = t("鱼已进入视野，即将咬钩 · 还需 {sec} 秒", { sec: Math.max(0, (state.biteAt - now) / 1000).toFixed(1) });
      else status.textContent = t("已抛竿 · 等待适宜水温与水深");
    } else if (state.phase === "reeling") status.textContent = t("猎物已上钩 · {name}", { name: fish ? fishName(fish) : t("未知") });
    else if (state.phase === "result") status.textContent = t("本轮垂钓结束");
    else status.textContent = `${fish ? t("当前目标 · {name}", { name: fishName(fish) }) : t("{sea}通关", { sea: t(currentSea().name) })} · ${state.nearEdge ? t("已贴船沿") : t("船上自由移动")}`;

    const challenge = $("#df-challenge");
    challenge.hidden = state.phase !== "reeling" || !state.challenge;
    if (state.challenge && state.phase === "reeling") updateChallengeUI(now);
    if (state.modal?.type === "gauge") updateGauge();
  }

  function updateChallengeUI(now) {
    const challenge = state.challenge;
    const fish = speciesById(challenge.fishId);
    const elapsed = Math.max(0, (now - challenge.start) / 1000);
    const second = Math.min(fish.stages.reduce((sum, stage) => sum + stage.duration, 0), Math.floor(elapsed) + 1);
    const info = stageForSecond(fish, second) || stageForSecond(fish, second - 1);
    if (!info) return;
    const stage = info.stage;
    const force = reelForce(now);
    $("#df-challenge-stage").textContent = t(stage.label);
    $("#df-challenge-time").textContent = `${Math.max(0, info.end - elapsed).toFixed(1)} s`;
    $("#df-challenge-instruction").textContent = t("{hint}；本阶段已达成 {done} / {need} 秒", { hint: t(stage.hint), done: challenge.stageDone ? stage.need : challenge.streak, need: stage.need });
    $("#df-force-value").textContent = String(force);
    $("#df-force-fill").style.width = `${clamp(force / 70 * 100, 0, 100)}%`;
    const target = $("#df-force-target");
    target.style.left = `${stage.min / 70 * 100}%`;
    target.style.width = `${(stage.max - stage.min) / 70 * 100}%`;
    const remaining = info.end - elapsed;
    const warning = $("#df-challenge-warning");
    warning.hidden = !(remaining <= 2 && !challenge.stageDone);
    warning.textContent = t("仅剩 {sec} 秒：保持 {min}–{max}N！", { sec: Math.max(0, remaining).toFixed(1), min: stage.min, max: stage.max });
  }

  function checks() {
    const fish = currentTarget();
    if (!fish) return {};
    const temp = temperatureNow();
    const depth = depthNow();
    return {
      temp: { ok: temp >= fish.temp[0] && temp <= fish.temp[1], actual: `${temp.toFixed(1)}°C`, required: `${fish.temp[0]}–${fish.temp[1]}°C` },
      depth: { ok: depth >= fish.depth[0] && depth <= fish.depth[1], actual: `${depth.toFixed(1)}m`, required: `${fish.depth[0]}–${fish.depth[1]}m` },
      bait: { ok: fish.baits.includes(state.bait), actual: state.bait ? t(state.bait) : t("未选"), required: fish.baits.map((bait) => t(bait)).join(" / ") },
      rod: { ok: fish.rod === state.rod, actual: state.rod ? t(state.rod) : t("未选"), required: t(fish.rod) }
    };
  }

  function updateGauge() {
    Object.entries(checks()).forEach(([key, check]) => {
      const row = $(`[data-check="${key}"]`);
      if (!row) return;
      row.classList.toggle("is-ok", check.ok);
      const value = $("[data-check-value]", row);
      value.textContent = `${check.ok ? t("满足") : t("未满足")} · ${t("当前")} ${check.actual}`;
    });
  }

  function openTool(tool) {
    if (!state.entered && !["log", "bait", "rod"].includes(tool)) { toast(t("请先点击{sea}进入船上场景", { sea: t(currentSea().name) })); return; }
    if (state.phase === "reeling") { toast(t("收杆计时尚未结束，请先完成当前操作")); return; }
    if (tool === "log") openModal("log", { id: state.logId || targetOrLast().id });
    else openModal(tool);
  }

  function openModal(type, data = null) {
    state.modal = { type, data };
    const backdrop = $("#df-modal");
    const dialog = $("#df-dialog");
    dialog.className = "df-dialog";
    let title = "";
    let subtitle = "";
    let body = "";
    if (type === "guide") {
      title = t("新手导览"); subtitle = t("参数与功能一览"); body = guideView();
    } else if (type === "water") {
      const fish = targetOrLast();
      title = t("水温"); subtitle = t("温度计 · 显示当前海水温度"); body = `<div class="df-big-reading"><strong data-live="temp">${temperatureNow().toFixed(1)} °C</strong><span>${t("当前海水温度")}</span></div><div class="df-info-grid"><div class="df-info-card"><small>${t("目标鱼类")}</small><strong>${fishName(fish)}</strong><p>${t("适宜水温 {a}–{b}°C", { a: fish.temp[0], b: fish.temp[1] })}</p></div><div class="df-info-card"><small>${t("当前时间")}</small><strong data-live="time">${formatTime()}</strong><p>${t("水温随昼夜推移而变化")}</p></div></div>`;
    } else if (type === "direction") {
      title = t("方向"); subtitle = t("指南针显示船头朝向"); body = `<div class="df-compass"><span class="df-compass-needle" data-live="needle"></span></div><div class="df-big-reading"><strong data-live="heading">${t(directionName())} · ${Math.round(state.heading * 180 / Math.PI)}°</strong><span>${t("船头朝向")}</span></div><p class="df-dialog-copy">${t("非抛竿状态下：方向键以当前视角为准前后左右移动；拖动画面旋转视角；长按R、L顺时针、逆时针转船头；长按S、K前进、后退。")}</p>`;
    } else if (type === "wind") {
      const sea = currentSea();
      title = t("风级与风向"); subtitle = t("{sea}当前海况", { sea: t(sea.name) }); body = `<div class="df-info-grid"><div class="df-info-card"><small>${t("风向")}</small><strong>${t(sea.windFrom)}${t("风")}</strong><p>${t("风由{from}方向吹来", { from: t(sea.windFrom) })}</p></div><div class="df-info-card"><small>${t("风级")}</small><strong>${t("{level}级", { level: sea.level })}</strong><p>${t(sea.waveText)}</p></div></div>`;
    } else if (type === "time") {
      title = t("时间"); subtitle = t("海域数字钟"); body = `<div class="df-big-reading"><strong data-live="time">${formatTime()}</strong><span>${t("第{day}日", { day: Math.floor(state.minutes / 1440) + 1 })}</span></div>`;
    } else if (type === "depth") {
      title = t("船行驶深度"); subtitle = t("实时深度表 · {sea}海底剖面", { sea: t(currentSea().name) }); body = depthView();
    } else if (type === "map") {
      title = t("俯瞰全景地图"); subtitle = t("红点为实时船位 · 左侧为陆地线"); body = `<div class="df-map-large"><div class="df-map"><span class="df-map-north">N ↑</span><span class="df-map-boat" data-map-boat></span></div><div class="df-map-labels"><span>${t("西 / 浅 / 陆地")}</span><span data-coordinates></span><span>${t("东 / 深")}</span></div></div><p class="df-dialog-copy">${t("活动范围为30km × 30km。船抵达边界后无法继续越界。")}</p>`;
    } else if (type === "log") {
      const fish = speciesById(data?.id || state.logId);
      state.logId = fish.id;
      title = t("垂钓日志"); subtitle = t("出现条件、装备与收杆指南 · 点击馆藏图可查阅物种"); body = logView(fish); dialog.classList.add("df-dialog-wide");
    } else if (type === "bait") {
      title = t("饵料"); subtitle = t("点击图片选定本次垂钓的饵料"); body = `<div class="df-item-grid">${BAITS.map((bait, index) => `<button class="df-item-card${state.bait === bait ? " is-selected" : ""}" type="button" data-select-bait="${bait}"><span class="df-item-visual"><img src="fishing/bait-${index + 1}.jpg" alt="${t(bait)}" loading="lazy"></span><strong>${t(bait)}</strong><small>${t(BAIT_NOTES[index])}</small></button>`).join("")}</div>`;
    } else if (type === "rod") {
      title = t("钓竿"); subtitle = t("点击图片选定本次垂钓的钓竿"); body = `<div class="df-item-grid">${RODS.map((rod, index) => `<button class="df-item-card${state.rod === rod ? " is-selected" : ""}" type="button" data-select-rod="${rod}"><span class="df-item-visual"><img src="fishing/rod-${index + 1}.jpg" alt="${t(rod)}" loading="lazy"></span><strong>${t(rod)}</strong><small>${t(ROD_NOTES[index])}</small></button>`).join("")}</div>`;
    } else if (type === "radar") {
      title = t("雷达"); subtitle = t("显示当前最新解锁的目标"); body = `<div class="df-radar"><span class="df-radar-dot"></span></div><div class="df-big-reading"><strong>${fishName(targetOrLast())}</strong><span>${environmentSummary(currentTarget())}</span></div>`;
    } else if (type === "gauge") {
      title = t("垂钓条件量表"); subtitle = t("当前目标：{name} · 绿色为满足，红色为未满足", { name: fishName(targetOrLast()) }); body = gaugeView();
    } else if (type === "result") {
      body = resultView(data); dialog.classList.add("df-result-dialog");
      title = data.success ? t("垂钓结果") : t("猎物逃脱"); subtitle = data.success ? t("馆藏与后续解锁已更新") : t("本轮不修改解锁进度");
    } else if (type === "seas") {
      title = t("海域图");
      subtitle = t("点击已开放海域登船 · 未开放海域需先钓毕前一片海域");
      body = `<div class="df-sea-map">${SEAS.map((sea, index) => {
        const unlocked = seaUnlocked(index);
        const done = seaDone(index);
        const stateLabel = done ? t("已全部钓获") : unlocked ? t("已开放") : t("未开放");
        return `<button class="df-sea-map-card${unlocked ? "" : " is-locked"}${index === state.sea ? " is-current" : ""}" type="button"${unlocked ? ` data-action="sea-enter" data-sea="${index}"` : " disabled"}>
          <span class="df-sea-map-photo" style="background-image:url('${sea.photo}')" aria-hidden="true"></span>
          <span class="df-sea-map-body"><span class="df-sea-map-state">${stateLabel}</span><strong>${t(sea.name)}</strong><small>${t(sea.windFrom)}${t("风")} · ${t("{level}级", { level: sea.level })} · ${unlocked ? t("已可登船") : t("尚未开放")}</small></span>
          <span class="df-sea-map-credit">${sea.credit}</span>
        </button>`;
      }).join("")}</div><p class="df-dialog-copy">${t("四片海域各六种鱼，共二十四种；金奖券在每个海域六鱼全通后生成。")}</p><div class="df-dialog-foot"><button class="df-action" type="button" data-action="close-modal">${t("返回船上")}</button></div>`;
      dialog.classList.add("df-dialog-wide");
    } else if (type === "reset") {
      title = t("重新开始"); subtitle = t("清空本次垂钓进度"); body = `<p class="df-dialog-copy">${t("将重置全部海域的解锁进度、船位、时间、装备与当前抛竿状态。原有静态垂钓的数据不受影响。")}</p><div class="df-dialog-foot"><button class="df-action" type="button" data-action="close-modal">${t("取消")}</button><button class="df-action is-primary" type="button" data-action="confirm-reset">${t("确认重置")}</button></div>`;
    } else if (type === "ticket") {
      const earned = [0, 1, 2, 3].filter((index) => seaDone(index));
      const selected = data?.sea != null && earned.includes(data.sea) ? data.sea : (seaDone(state.sea) ? state.sea : earned[earned.length - 1]);
      title = t("垂钓之王 · 金奖券");
      if (selected == null) {
        subtitle = t("尚未获得金奖券");
        body = `<p class="df-dialog-copy">${t("每个海域的金奖券只在该海域六种鱼全部钓获后生成，共四张。")}</p><div class="df-dialog-foot"><button class="df-action is-primary" type="button" data-action="close-modal">${t("返回船上")}</button></div>`;
      } else {
        state.ticketSea = selected;
        subtitle = t("{sea}六鱼全通 · 填写姓名后可下载券面图片", { sea: t(SEAS[selected].name) });
        body = ticketView(selected);
        dialog.classList.add("df-dialog-wide");
        requestAnimationFrame(() => drawTicket());
      }
    }
    $("#df-dialog-title").textContent = title;
    $("#df-dialog-subtitle").textContent = subtitle;
    $("#df-dialog-body").innerHTML = body;
    const close = $(".df-dialog-close", dialog);
    close.dataset.action = type === "result" ? "continue" : "close-modal";
    backdrop.hidden = false;
    updateUI(performance.now());
    requestAnimationFrame(() => close.focus());
  }

  function closeModal() {
    $("#df-modal").hidden = true;
    state.modal = null;
    if (state.phase === "result") {
      clearTimeout(resultTimer);
      state.phase = state.entered ? "sailing" : "menu";
      state.lastResult = null;
      state.resultShown = false;
      state.eligibleSince = null;
      state.biteAt = null;
      state.waitStarted = null;
      resetReel();
      updateUI(performance.now());
    }
  }

  function depthView() {
    const depth = depthNow();
    const left = 46, right = 300, top = 44, bottom = 160;
    const width = right - left;
    const px = left + clamp(state.x / 30, 0, 1) * width;
    const span = currentSea().depthSpan;
    const py = top + clamp(depth / span, 0, 1) * (bottom - top);
    const fish = targetOrLast();
    const bandA = left + clamp(fish.depth[0] / span, 0, 1) * width;
    const bandB = left + clamp(fish.depth[1] / span, 0, 1) * width;
    const depthLabelX = px > 210 ? px - 14 : px + 14;
    const depthAnchor = px > 210 ? "end" : "start";
    return `<div class="df-big-reading"><strong data-live="depth">${depth.toFixed(1)} m</strong><span>${t("当前船位水深")}</span></div><div class="df-profile"><svg viewBox="0 0 320 196" role="img" aria-label="${t("{sea}海底剖面：自西向东由浅至深", { sea: t(currentSea().name) })}"><defs><linearGradient id="df-seaLayer" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5ea8b2" stop-opacity=".5"/><stop offset="1" stop-color="#0a2a33" stop-opacity=".9"/></linearGradient></defs><polygon points="${left},${top} ${right},${top} ${right},${bottom}" fill="url(#df-seaLayer)"/><polygon points="${left},${top} ${right},${bottom} ${left},${bottom}" fill="#081c23"/><rect x="${Math.min(bandA, bandB)}" y="${top}" width="${Math.max(Math.abs(bandB - bandA), 1)}" height="${bottom - top}" fill="#e3c46a" opacity=".12"/><line x1="${left}" y1="${top}" x2="${right}" y2="${top}" stroke="#e3c46a" stroke-width="1.8"/><line x1="${left}" y1="${top}" x2="${right}" y2="${bottom}" stroke="#a7cbc5" stroke-width="1.3"/><line x1="${left}" y1="${top}" x2="${left}" y2="${bottom}" stroke="#9fb6ae" stroke-width=".9" stroke-dasharray="3 3"/><text x="${right}" y="${top - 12}" text-anchor="end">${t("海平面")}</text><text x="${left - 8}" y="${top - 8}" text-anchor="end">0m</text><text x="${left - 8}" y="${(top + bottom) / 2 + 3}" text-anchor="end">${Math.round(span / 2)}m</text><text x="${left - 8}" y="${bottom + 3}" text-anchor="end">${span}m</text><text x="${left}" y="${bottom + 20}" text-anchor="middle">0km</text><text x="${right}" y="${bottom + 20}" text-anchor="end">30km</text><line x1="${left}" y1="${(top + bottom) / 2}" x2="${right}" y2="${(top + bottom) / 2}" stroke="#9fc0ba" stroke-width=".5" stroke-dasharray="2 5" opacity=".45"/><line data-live="profile-line" x1="${px}" y1="${top}" x2="${px}" y2="${py}" stroke="#f0d78f" stroke-width="1.1" stroke-dasharray="4 3"/><g data-live="profile-boat" transform="translate(${px} ${top})"><path d="M-11 0h22l-4 5h-14z" fill="#f6ecc9"/><path d="M0 0v-15l8 9z" fill="#f6ecc9"/></g><circle data-live="profile-depth-dot" cx="${px}" cy="${py}" r="3.2" fill="#e3c46a"/><circle data-live="profile-depth-halo" cx="${px}" cy="${py}" r="7" fill="none" stroke="#e3c46a" stroke-width=".8" opacity=".55"/><text data-live="profile-depth-label" x="${depthLabelX}" y="${py + 3}" text-anchor="${depthAnchor}">${depth.toFixed(0)}m</text></svg></div><p class="df-dialog-copy">${t("{sea}海底自西向东由0m加深至{max}m，呈楔形；船朝正北、正南航行时水深不变，朝正东加深最快。", { sea: t(currentSea().name), max: span })}</p><p class="df-dialog-copy">${t("每种鱼都有宜居深度区间，当前目标{name}为{d0}–{d1}m。区间内越接近中值越容易咬钩：等待时间由中值处的约10秒向区间两端增至约30秒，归一化后近似正态分布。", { name: fishName(fish), d0: fish.depth[0], d1: fish.depth[1] })}</p><p class="df-dialog-copy">${t("图中金色竖带即该鱼的宜居深度区间。")}</p>`;
  }

  function enterMuseum() {
    closeModal();
    const link = document.querySelector('#main-nav .nav-item[data-page="intro"]') || document.querySelector('[data-page="intro"]');
    if (link) link.click();
    else location.hash = "#/intro";
  }

  function guideView() {
    const items = [
      ["01", "水温", "点击弹出温度计，显示当前海水温度。", "tool-water"],
      ["02", "方向", "点击弹出指南针，显示船头朝向。非抛竿状态下，方向键可让你以当前视角为准在甲板前后左右平移，拖动画面旋转视角；长按R、L船头顺、逆时针旋转，长按S、K船前进、后退。", "tool-direction"],
      ["03", "风级与风向", "点击显示当前风级与风向。", "tool-wind"],
      ["04", "时间", "点击弹出数字钟，显示当前时间。", "tool-time"],
      ["05", "船行驶深度", "点击显示实时深度表与海底剖面。", "tool-depth"],
      ["06", "俯瞰全景地图", "点击显示所在海域的鸟瞰地图，并以红点标记船位。", "tool-map"],
      ["07", "垂钓日志", "可在此查到一切可钓鱼类的信息与收杆指南；点击头像可进入对应馆藏窗口。", "tool-log"],
      ["08", "饵料", "以图文弹窗列出全部饵料，点击即选定。饵料不符时，即使操作达标也有45%概率最终失败。", "tool-bait"],
      ["09", "钓竿", "以图文弹窗列出全部钓竿，点击即选定。钓竿不符时，即使操作达标也有45%概率最终失败。", "tool-rod"],
      ["10", "雷达", "显示本次猎物所需的水温、深度、饵料、钓竿是否满足；未满足为红色，满足为绿色。", "tool-radar"],
      ["11", "抛竿", "选好饵料与钓竿并贴住船沿后方可抛竿，抛竿后位置锁定。", "guide-cast"],
      ["12", "收杆", "猎物上钩后方可点击；上钩即自动计时。每秒点击a次约等于10a牛顿，力度上限50牛顿；持续按住超过0.8秒，视为60牛顿以上。", "guide-reel"],
      ["13", "起杆重钓", "已抛竿而鱼未上钩时点击，解除锁定，可重新选择垂钓位置。", "guide-reset"],
      ["14", "收杆力度", "上钩后实时显示每秒收杆力度，力度需落在白色区间内。", "guide-force"]
    ];
    const museum = `<section class="df-guide-museum"><img src="${encodeURI("1.前言.png")}" alt="" loading="lazy"><div><strong>${t("垂钓博物志")}</strong><p>${t("本板块可垂钓的二十四种海鱼，全部取自清宫海错馆馆藏；每一条都对应《海错图》中的一手绘画、原文与现代考证，可进馆看看。")}</p><button class="df-action is-primary" type="button" data-action="enter-museum">${t("进馆览阅垂钓博物志")}</button></div></section>`;
    return `${museum}<ol class="df-guide-list">${items.map(([number, title, copy, art]) => `<li><b>${number}</b><div><div class="df-guide-copy"><strong>${t(title)}</strong><p>${t(copy)}</p></div>${art ? `<figure class="df-guide-figure${art === "guide-force" ? " is-wide" : ""}"><img class="df-guide-photo${art === "guide-force" ? " is-wide" : ""}" src="fishing/${art}.jpg?v=2" alt="" loading="lazy">${art === "guide-force" ? `<figcaption>${t("图中为收杆时的力度量表，白色区间即需要保持的力度。")}</figcaption>` : ""}</figure>` : ""}</div></li>`).join("")}</ol><div class="df-dialog-foot"><button class="df-action is-primary" type="button" data-action="close-modal">${t("收回")}</button></div>`;
  }

  function logView(fish) {
    const index = FISH.indexOf(fish);
    const status = state.caught.includes(fish.id) ? t("已捕获") : index === state.caught.length ? t("当前可垂钓") : t("尚未解锁");
    const species = `<div class="df-log-species">${FISH.map((item) => {
      const order = FISH.indexOf(item);
      const caught = state.caught.includes(item.id);
      const mark = caught ? t("已捕获") : order === state.caught.length ? t("可垂钓") : t("未解锁");
      return `<button class="df-log-species-card${item.id === fish.id ? " is-active" : ""}${caught ? " is-caught" : ""}" type="button" data-log-species="${item.id}"><span class="df-log-species-art"><img src="motion/${item.id}.png?v=3" alt="${t(fishName(item))}" loading="lazy"></span><b>${fishName(item)}</b><small>${mark}</small></button>`;
    }).join("")}</div>`;
    return `${species}<article class="df-log-list"><div class="df-log-profile"><img class="df-log-image" src="motion/${fish.id}.png?v=3" alt="${t("{name}馆藏图，点击打开馆藏详情", { name: fishName(fish) })}" data-species="${fish.id}" role="button" tabindex="0"><div><h4>${fishName(fish)}</h4><p>${t("{sea}第{index}种", { sea: t(currentSea().name), index: index + 1 })} · ${status}<br>${t("馆藏编号 {id}", { id: String(fish.id).padStart(3, "0") })}<br>${t("点击图片可跳转至现有馆藏小窗。")}</p></div></div><div class="df-condition-grid"><div class="df-condition"><small>${t("水温")}</small><strong>${fish.temp[0]}–${fish.temp[1]}°C</strong></div><div class="df-condition"><small>${t("水深")}</small><strong>${fish.depth[0]}–${fish.depth[1]}m</strong></div><div class="df-condition"><small>${t("钓竿")}</small><strong>${t(fish.rod)}</strong></div><div class="df-condition"><small>${t("饵料")}</small><strong>${fish.baits.map((bait) => t(bait)).join(" / ")}</strong></div></div><p class="df-capture-guide"><strong>${t("出现条件：")}</strong>${t("水温、深度和抛竿同时满足后，10–30秒内必定咬钩；宜居深度中值等待最短。")}<br><strong>${t("捕获条件：")}</strong>${t(fish.capture)}<br><strong>${t("装备风险：")}</strong>${t("饵料或钓竿不符时，即使操作达标，仍有45%概率最终失败。")}</p></article><div class="df-dialog-foot"><button class="df-action" type="button" data-tool="bait">${t("选饵料")}</button><button class="df-action" type="button" data-tool="rod">${t("选钓竿")}</button><button class="df-action is-primary" type="button" data-action="close-modal">${t("返回船上")}</button></div>`;
  }

  function gaugeView() {
    const labels = { temp: "水温", depth: "水深", bait: "饵料", rod: "钓竿" };
    return `<div class="df-check-list">${Object.entries(checks()).map(([key, check]) => `<div class="df-check${check.ok ? " is-ok" : ""}" data-check="${key}"><span>${t(labels[key])} · ${t("需要")} ${check.required}</span><span data-check-value>${check.ok ? t("满足") : t("未满足")} · ${t("当前")} ${check.actual}</span></div>`).join("")}</div><p class="df-inline-note">${t("水温与水深决定是否咬钩；饵料与钓竿错误不会阻止咬钩，但会带来45%的最终装备失败概率。")}</p><div class="df-dialog-foot"><button class="df-action is-primary" type="button" data-action="close-modal">${t("返回船上")}</button></div>`;
  }

  function resultView(result) {
    const fish = speciesById(result.fishId);
    if (!result.success) {
      const copy = result.reason === "equipment" ? t("本轮垂钓钓竿或饵料出了问题，猎物逃脱") : t("操作失误，猎物逃走了");
      return `<p class="df-result-eyebrow">RELEASED · ${t("重新整备")}</p><h4 class="df-result-title">${copy}</h4><p class="df-result-copy">${result.reason === "equipment" ? t("你的收杆步骤已达标，但装备触发了45%概率失败。请对照日志更换钓竿或饵料。") : t("未在对应时间窗内完成指定力度或连续秒数。请查阅日志，再次抛竿尝试。")}</p><div class="df-dialog-foot"><button class="df-action" type="button" data-log-species="${fish.id}">${t("查阅 {name} 日志", { name: fishName(fish) })}</button><button class="df-action is-primary" type="button" data-action="retry">${t("再来一次")}</button></div>`;
    }
    const next = currentTarget();
    const nextSea = seaDone(state.sea) && state.sea + 1 < SEAS.length ? state.sea + 1 : -1;
    const unlock = next
      ? t("新生物已解锁：{name}。左侧菜单已将最新目标切换为{name}。", { name: fishName(next) })
      : nextSea >= 0
        ? t("{prev}六鱼已全部钓获，{next}海域现已开放。", { prev: t(currentSea().name), next: t(SEAS[nextSea].name) })
        : t("{sea}六种鱼已全部捕获，可领取“垂钓之王”金奖券。", { sea: t(currentSea().name) });
    const dish = hasDish(fish.id);
    const dishText = dish ? (window.DISHES[fish.id].text?.[lang] || window.DISHES[fish.id].text?.zh || "") : "";
    const museum = `<button class="df-action" type="button" data-species="${fish.id}">${t("打开馆藏小窗")}</button>`;
    const actions = next
      ? `${museum}<button class="df-action is-primary" type="button" data-action="continue">${t("继续下一尾")}</button>`
      : nextSea >= 0
        ? `${museum}<button class="df-action is-primary" type="button" data-action="next-sea">${t("前往{sea}海域", { sea: t(SEAS[nextSea].name) })}</button><button class="df-action" type="button" data-action="ticket">${t("查看金奖券")}</button>`
        : `${museum}<button class="df-action is-primary" type="button" data-action="ticket">${t("领取垂钓之王金奖券")}</button><button class="df-action" type="button" data-action="open-launch">${t("返回海图")}</button>`;
    return `<p class="df-result-eyebrow">CATCH SUCCESS · ${t(currentSea().name)}</p><h4 class="df-result-title">${t("恭喜，钓得{name}！", { name: fishName(fish) })}</h4><p class="df-result-copy">${t("本次垂钓已记入垂钓日志。")}</p><div class="df-result-media${dish ? "" : " single"}"><figure><img src="motion/${fish.id}.png?v=3" alt="${t("{name}馆藏图", { name: fishName(fish) })}" data-species="${fish.id}" role="button" tabindex="0"><figcaption>${fishName(fish)} · ${t("点击图片查阅馆藏")}</figcaption></figure>${dish ? `<figure><img src="game/dish-${fish.id}.jpg" alt="${window.DISHES[fish.id].name}"><figcaption>${window.DISHES[fish.id].name}</figcaption></figure>` : ""}</div>${dish ? `<p class="df-result-recipe">${dishText}</p>` : ""}<div class="df-result-unlock">${unlock}</div><div class="df-dialog-foot">${actions}</div>`;
  }

  const ticketCache = new Map();
  let ticketDataPromise = null;
  function ensureTicketImages() {
    if (window.TICKET_IMAGE_DATA) return Promise.resolve(true);
    if (!ticketDataPromise) {
      ticketDataPromise = new Promise((resolve) => {
        const script = document.createElement("script");
        script.src = "ticket-images.js?v=2";
        script.onload = () => resolve(Boolean(window.TICKET_IMAGE_DATA));
        script.onerror = () => resolve(false);
        document.head.appendChild(script);
      });
    }
    return ticketDataPromise;
  }
  function ticketImage(id) {
    if (!ticketCache.has(id)) {
      ticketCache.set(id, new Promise((resolve) => {
        const image = new Image();
        image.onload = () => resolve(image);
        image.onerror = () => resolve(null);
        image.src = window.TICKET_IMAGE_DATA?.[id] || `motion/${id}.png?v=3`;
      }));
    }
    return ticketCache.get(id);
  }

  function ticketView(seaIndex) {
    const name = state.ticketName || "";
    const earned = [0, 1, 2, 3].filter((index) => seaDone(index));
    const tabs = earned.length > 1
      ? `<div class="df-ticket-tabs">${earned.map((index) => `<button class="df-ticket-tab${index === seaIndex ? " is-active" : ""}" type="button" data-action="ticket-sea" data-sea="${index}">${t(SEAS[index].name)}</button>`).join("")}</div>`
      : "";
    return `${tabs}<div class="df-ticket-wrap"><canvas class="df-ticket-canvas" id="df-ticket-canvas" width="1200" height="800" aria-label="${t("垂钓之王金奖券预览")}"></canvas></div><label class="df-ticket-field"><span>${t("钓者姓名")}</span><input id="df-ticket-name" type="text" maxlength="24" autocomplete="off" placeholder="${t("请输入姓名或雅号")}" value="${name.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;")}"></label><p class="df-inline-note">${t("券面图片由浏览器本地绘制并下载，不会上传姓名；重置将清空全部捕获记录，但不影响原静态垂钓数据。")}</p><div class="df-dialog-foot"><button class="df-action" type="button" data-action="download-ticket">${t("下载金奖券图片")}</button><button class="df-action" type="button" data-action="ticket-reset">${t("重置全部进度")}</button></div>`;
  }

  function paintTicket(canvas, images, fishes, seaIndex) {
    const ctx = canvas.getContext("2d");
    const W = canvas.width;
    const H = canvas.height;
    const serif = '"Songti SC", "Noto Serif SC", "Times New Roman", serif';
    const gradient = ctx.createLinearGradient(0, 0, W, H);
    gradient.addColorStop(0, "#0b2b32");
    gradient.addColorStop(0.55, "#12414a");
    gradient.addColorStop(1, "#0a242a");
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, W, H);
    ctx.globalAlpha = 0.14;
    ctx.strokeStyle = "#8fd0c4";
    ctx.lineWidth = 2;
    for (let row = 0; row < 6; row += 1) {
      ctx.beginPath();
      for (let x = 0; x <= W; x += 10) {
        const y = H - 150 + row * 20 + Math.sin(x / 90 + row) * 9;
        if (x) ctx.lineTo(x, y); else ctx.moveTo(x, y);
      }
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
    ctx.strokeStyle = "#e6c069";
    ctx.lineWidth = 3;
    ctx.strokeRect(38, 38, W - 76, H - 76);
    ctx.lineWidth = 1;
    ctx.strokeRect(52, 52, W - 104, H - 104);
    ctx.textAlign = "center";
    ctx.fillStyle = "#e6c069";
    ctx.font = `500 28px ${serif}`;
    ctx.fillText(t("清宫海错馆 · 动态垂钓"), W / 2, 118);
    ctx.fillStyle = "#f6ecd0";
    ctx.font = `500 82px ${serif}`;
    ctx.fillText(t("垂钓之王"), W / 2, 224);
    ctx.fillStyle = "rgba(240, 232, 205, .7)";
    ctx.font = `400 22px ${serif}`;
    ctx.fillText(t("{sea}六鱼 · 全数登舟 · 垂钓纪念", { sea: t(SEAS[seaIndex].name) }), W / 2, 266);
    ctx.fillStyle = "#e6c069";
    ctx.font = `500 42px ${serif}`;
    ctx.fillText(state.ticketName || t("无名钓者"), W / 2, 344);
    const cellWidth = 150;
    const startX = (W - cellWidth * fishes.length) / 2;
    images.forEach((image, index) => {
      const centerX = startX + cellWidth * index + cellWidth / 2;
      if (image && image.width) {
        const maxWidth = cellWidth - 26;
        const maxHeight = 132;
        const scale = Math.min(maxWidth / image.width, maxHeight / image.height);
        const width = image.width * scale;
        const height = image.height * scale;
        ctx.drawImage(image, centerX - width / 2, 470 - height / 2, width, height);
      } else {
        ctx.strokeStyle = "rgba(230, 192, 105, .45)";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(centerX, 470, 44, 0, Math.PI * 2);
        ctx.stroke();
      }
    });
    fishes.forEach((fish, index) => {
      const centerX = startX + cellWidth * index + cellWidth / 2;
      ctx.fillStyle = "rgba(246, 236, 208, .88)";
      ctx.font = `400 20px ${serif}`;
      ctx.fillText(fishName(fish), centerX, 548);
    });
    ctx.strokeStyle = "rgba(230, 192, 105, .4)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(W / 2 - 190, 386);
    ctx.lineTo(W / 2 + 190, 386);
    ctx.stroke();
    ctx.fillStyle = "rgba(240, 232, 205, .6)";
    ctx.font = `400 18px ${serif}`;
    const date = new Date(state.ticketDates[seaIndex] || Date.now());
    ctx.fillText(t("{year} 年 {month} 月 {day} 日 · 清宫海错馆数字博物志", { year: date.getFullYear(), month: date.getMonth() + 1, day: date.getDate() }), W / 2, 628);
    ctx.fillStyle = "#9c392c";
    ctx.font = `500 24px ${serif}`;
    ctx.fillText(t("海错垂钓"), W - 132, 690);
    ctx.strokeStyle = "#9c392c";
    ctx.lineWidth = 2;
    ctx.strokeRect(W - 196, 654, 128, 56);
  }

  async function drawTicket() {
    const canvas = $("#df-ticket-canvas");
    if (!canvas) return;
    await ensureTicketImages();
    const seaIndex = state.ticketSea;
    const fishes = SEA_FISH[seaIndex] || FISH;
    const images = await Promise.all(fishes.map((fish) => ticketImage(fish.id)));
    if (!$("#df-ticket-canvas")) return;
    paintTicket(canvas, images, fishes, seaIndex);
    try { state.ticketData = canvas.toDataURL("image/png"); }
    catch { state.ticketData = ""; }
  }

  function downloadTicket() {
    const canvas = $("#df-ticket-canvas");
    if (!canvas) return;
    let data = state.ticketData;
    let plainExport = false;
    if (!data) {
      try { data = canvas.toDataURL("image/png"); }
      catch {
        /* 以本地文件打开时馆藏图会污染画布，换一张新画布绘制无图版券面后导出 */
        const plain = document.createElement("canvas");
        plain.width = canvas.width;
        plain.height = canvas.height;
        paintTicket(plain, [], SEA_FISH[state.ticketSea] || FISH, state.ticketSea);
        try { data = plain.toDataURL("image/png"); }
        catch { data = ""; }
        plainExport = Boolean(data);
        drawTicket();
      }
    }
    if (!data) { toast(t("无法导出图片，请通过本地服务器或公网版打开页面")); return; }
    const link = document.createElement("a");
    link.href = data;
    link.download = `${t("垂钓之王")}-${t(SEAS[state.ticketSea].name)}-${state.ticketName || t("无名钓者")}.png`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    toast(plainExport ? t("以本地文件打开时，券面已省略馆藏图后导出") : t("金奖券已开始下载"));
  }

  root.addEventListener("click", (event) => {
    const tool = event.target.closest("[data-tool]");
    if (tool) {
      if (tool.dataset.tool === "museum") { enterMuseum(); return; }
      openTool(tool.dataset.tool); return;
    }
    const logSpecies = event.target.closest("[data-log-species]");
    if (logSpecies) { openModal("log", { id: Number(logSpecies.dataset.logSpecies) }); return; }
    const bait = event.target.closest("[data-select-bait]");
    if (bait) {
      state.bait = bait.dataset.selectBait;
      openModal("bait");
      toast(t("已选用饵料：{name}", { name: t(state.bait) }));
      return;
    }
    const rod = event.target.closest("[data-select-rod]");
    if (rod) {
      state.rod = rod.dataset.selectRod;
      engine?.buildRod();
      openModal("rod");
      toast(t("已持握：{name}", { name: t(state.rod) }));
      return;
    }
    const action = event.target.closest("[data-action]")?.dataset.action;
    if (!action || action === "reel") return;
    if (action === "demo-time") { state.minutes = 360; toast(t("时间已调至 06:00")); }
    else if (action === "guide") openModal("guide");
    else if (action === "enter-museum") enterMuseum();
    else if (action === "gauge") openModal("gauge");
    else if (action === "reset-prototype") openModal("reset");
    else if (action === "confirm-reset") resetSession();
    else if (action === "ticket") openModal("ticket");
    else if (action === "download-ticket") downloadTicket();
    else if (action === "ticket-reset") resetSession();
    else if (action === "enter-sea") enterSea(Number(event.target.closest("[data-sea]")?.dataset.sea || 0));
    else if (action === "sea-map") openModal("seas");
    else if (action === "sea-enter") { const index = Number(event.target.closest("[data-sea]")?.dataset.sea); closeModal(); enterSea(index); }
    else if (action === "ticket-sea") openModal("ticket", { sea: Number(event.target.closest("[data-sea]")?.dataset.sea) });
    else if (action === "next-sea") enterSea(Math.min(state.sea + 1, SEAS.length - 1));
    else if (action === "open-launch") {
      state.entered = false;
      state.phase = "menu";
      state.modal = null;
      state.resultShown = true;
      $("#df-modal").hidden = true;
      $("#df-launch").hidden = false;
      updateSeaChrome();
      updateUI(performance.now());
    }
    else if (action === "cast") castLine();
    else if (action === "reset-cast") resetCast();
    else if (action === "close-modal") closeModal();
    else if (action === "continue") continueFromResult();
    else if (action === "retry") retryCatch();
  });

  $("#df-modal").addEventListener("input", (event) => {
    if (event.target.id === "df-ticket-name") {
      state.ticketName = event.target.value.slice(0, 24);
      drawTicket();
    }
  });

  $("#df-modal").addEventListener("click", (event) => {
    if (event.target === $("#df-modal") && state.modal?.type !== "result") closeModal();
  });

  const reelSelector = "#df-reel-button";
  root.addEventListener("pointerdown", (event) => {
    const reelButton = event.target.closest(reelSelector);
    if (!reelButton || state.phase !== "reeling") return;
    event.preventDefault();
    reelButton.setPointerCapture(event.pointerId);
    state.reel.down = true;
    state.reel.downAt = performance.now();
    state.reel.holdSince = state.reel.downAt;
    state.reel.ignoreClick = false;
    reelButton.classList.add("is-reeling");
  });
  root.addEventListener("pointerup", (event) => {
    if (!event.target.closest(reelSelector)) return;
    state.reel.ignoreClick = state.reel.down && performance.now() - state.reel.holdSince >= 800;
    state.reel.down = false;
  });
  root.addEventListener("pointercancel", (event) => {
    if (!event.target.closest(reelSelector)) return;
    state.reel.down = false;
    state.reel.ignoreClick = true;
  });
  root.addEventListener("click", (event) => {
    const reelButton = event.target.closest(reelSelector);
    if (!reelButton || state.phase !== "reeling") return;
    if (state.reel.ignoreClick) { state.reel.ignoreClick = false; return; }
    state.reel.times.push(performance.now());
  });
  root.addEventListener("contextmenu", (event) => {
    if (event.target.closest(reelSelector)) event.preventDefault();
  });

  const canvas = $("#df-canvas");
  let drag = null;
  canvas.addEventListener("pointerdown", (event) => {
    if (!state.entered) return;
    canvas.setPointerCapture(event.pointerId);
    drag = { id: event.pointerId, x: event.clientX, y: event.clientY };
  });
  canvas.addEventListener("pointermove", (event) => {
    if (!drag || drag.id !== event.pointerId || state.phase !== "sailing") return;
    const dx = event.clientX - drag.x;
    const dy = event.clientY - drag.y;
    drag.x = event.clientX; drag.y = event.clientY;
    state.viewYaw -= dx * 0.0042;
    state.viewPitch = clamp(state.viewPitch - dy * 0.0036, -Math.PI / 2 + 0.03, Math.PI / 2 - 0.03);
  });
  const stopDrag = () => { drag = null; };
  canvas.addEventListener("pointerup", stopDrag);
  canvas.addEventListener("pointercancel", stopDrag);

  root.addEventListener("pointerdown", (event) => {
    const button = event.target.closest("[data-hold]");
    if (!button || state.phase !== "sailing") return;
    event.preventDefault();
    button.setPointerCapture(event.pointerId);
    nudgePlayer(button.dataset.hold);
    heldKeys.add(button.dataset.hold);
    button.classList.add("is-held");
  });
  const releaseHold = (event) => {
    const button = event.target.closest("[data-hold]");
    if (!button) return;
    heldKeys.delete(button.dataset.hold);
    button.classList.remove("is-held");
  };
  root.addEventListener("pointerup", releaseHold);
  root.addEventListener("pointercancel", releaseHold);

  document.addEventListener("keydown", (event) => {
    if (!isActive()) return;
    if (event.code === "Escape" && state.modal) {
      if (state.modal.type === "result") continueFromResult();
      else closeModal();
      return;
    }
    if (!state.entered) return;
    if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "KeyS", "KeyK", "KeyR", "KeyL"].includes(event.code)) {
      if (state.phase === "sailing") { event.preventDefault(); if (!event.repeat) nudgePlayer(event.code); heldKeys.add(event.code); }
    }
  });
  document.addEventListener("keyup", (event) => { heldKeys.delete(event.code); });

  root.addEventListener("keydown", (event) => {
    if ((event.key === "Enter" || event.key === " ") && event.target.matches("img[data-species]")) {
      event.preventDefault();
      event.target.click();
    }
  });

  document.addEventListener("visibilitychange", () => { if (isActive()) startLoop(); else stopLoop(); });
  new MutationObserver(() => { if (isActive()) startLoop(); else stopLoop(); }).observe(pagePanel, { attributes: true, attributeFilter: ["hidden", "class"] });

  renderFishList();
  setMode("dynamic");
  updateUI(performance.now());
  watchLanguage();
  window.DynamicFishingPrototype = Object.freeze({
    version: "1.0.0",
    scope: "四片海域各六种鱼",
    getState: () => ({ mode: state.mode, phase: state.phase, sea: state.sea, seaKey: currentSea().key, x: state.x, y: state.y, time: formatTime(), depth: depthNow(), temperature: temperatureNow(), bait: state.bait, rod: state.rod, caught: [...state.caught], caughtBySea: state.caughtBySea.map((list) => [...list]), nearEdge: state.nearEdge, player: { ...state.player } }),
    /* 仅供验收入口：跳转海域并直接打开金奖券 */
    enterSea: (index) => enterSea(index),
    previewTicket: () => { state.entered = true; state.caughtBySea[state.sea] = FISH.map((fish) => fish.id); state.caught = state.caughtBySea[state.sea]; state.ticketDates[state.sea] = Date.now(); renderFishList(); updateSeaChrome(); openModal("ticket"); }
  });
})();
