/* 首屏脚本（上线版，按 V3.9 合并）：hero-v3（视差）+ hero-v3.3（全息透镜/进场扫描）+ hero-v3.9（橙色光圈参数）。需先加载 crystalized-ball.js */

/* ==== 原 hero-v3.js ==== */
/* =========================================================
   HERO V3 · 主视觉动效
   进场（背景→大字→人物依次出现）、鼠标轻视差（三层不同深度）、滚动退场。
   ========================================================= */
(() => {
  'use strict';
  const hero = document.querySelector('.hv3');
  if (!hero) return;
  const layers = [...hero.querySelectorAll('[data-depth]')].map(el => ({ el, d: +el.dataset.depth }));
  const bottom = hero.querySelector('.v3-bottom');
  const H = window.HERO || { mx: 0, my: 0, scroll: 0 };
  const REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const lerp = (a, b, t) => a + (b - a) * t;

  // 已取消“长按点燃”：main.js 仍会在首屏按下时开始计时，这里立刻结束它
  hero.addEventListener('pointerdown', () => setTimeout(() => dispatchEvent(new PointerEvent('pointerup')), 0));

  hero.querySelectorAll('video').forEach(v => document.addEventListener('visibilitychange', () => { document.hidden ? v.pause() : v.play().catch(() => {}); }));

  let introT = 0, intro = false;
  const start = () => { if (intro) return; intro = true; hero.classList.add('is-in'); introT = performance.now(); };
  addEventListener('hero:intro', start);
  setTimeout(start, 4000);

  const s = { x: 0, y: 0, sp: 0 };
  const ease = t => 1 - Math.pow(1 - t, 4);
  function tick(now) {
    const k = intro ? Math.min(1, (now - introT) / 2800) : 0;
    s.x = lerp(s.x, REDUCED ? 0 : -H.mx, .05);
    s.y = lerp(s.y, REDUCED ? 0 : H.my, .05);
    s.sp = lerp(s.sp, Math.min(1, H.scroll || 0), .18);
    for (const { el, d } of layers) {
      const introSc = REDUCED ? 1 : 1 + (.06 * d) * (1 - ease(k));
      el.style.setProperty('--px', (s.x * 14 * d).toFixed(2) + 'px');
      el.style.setProperty('--py', (s.y * 8 * d + s.sp * 90 * (1.2 - d)).toFixed(2) + 'px');
      el.style.setProperty('--sc', (introSc + s.sp * .05 * d).toFixed(4));
      el.style.setProperty('--br', (1 - s.sp * .45).toFixed(3));
    }
    if (!REDUCED && s.sp > .001) bottom.style.cssText = `transform:translate3d(0,${(-s.sp * 60).toFixed(1)}px,0);opacity:${(1 - s.sp * 1.5).toFixed(3)}`;
    else bottom.style.cssText = '';
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
})();
;

/* ==== 原 hero-v3.3.js ==== */
/* =========================================================
   HERO V3.3 · 全息透视镜
   图2（抠出来的线条人物，透明背景）画在人物层里的 canvas 上，平时看不见；
   鼠标处有一枚带惯性的柔边圆形“透镜”，只在人物身上显出线条版，背景不受影响。
   透镜里有很淡的细扫描线和一道缓慢下扫的光带；移动越快透镜略微变大，
   鼠标离开首屏后透镜慢慢收拢消失。
   触屏没有悬停，改为每隔几秒在人物头部附近自动扫过一次。
   进场：首屏进场时一道白色渐变扫描光从头顶向下扫过人物，扫过处先转为线框，随后恢复实体。
   旧的“故障马赛克”方案保留在 hero-v3.3-glitch.js，可在 index-v3.3.html 里换回。
   ========================================================= */
(() => {
  'use strict';
  const hero = document.querySelector('.hv33');
  const cv = hero && hero.querySelector('.v33-wire');
  if (!cv || matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const CFG = {
    radius: 170,   // 透镜半径（CSS px）
    grow: .35,     // 快速移动时最多放大的比例
    feather: .45,  // 柔边宽度（占半径比例），越大越柔
    follow: .14,   // 跟随惯性，越小越“拖”
    scan: .22,     // 扫描线浓度
    introDelay: 900,  // 进场扫描：人物淡入后多久开始（ms）
    introDur: 2600,   // 扫描光从头到脚用时（ms）
    introBand: .26    // 线框拖尾长度（占画面高度比例），越大线框停留越久
  };

  const ctx = cv.getContext('2d');
  const img = new Image();
  img.decoding = 'async';
  img.src = cv.dataset.src;

  let ready = false, W = 0, H = 0, dpr = 1, lines = null;
  function resize() {
    dpr = Math.min(devicePixelRatio || 1, 1.5);
    W = cv.width = Math.max(1, Math.round(cv.offsetWidth * dpr));
    H = cv.height = Math.max(1, Math.round(cv.offsetHeight * dpr));
    // 细扫描线纹理：每 3px 一条暗线
    const p = document.createElement('canvas'); p.width = 4; p.height = Math.round(3 * dpr);
    const g = p.getContext('2d'); g.fillStyle = `rgba(0,0,0,${CFG.scan})`; g.fillRect(0, 0, 4, Math.max(1, Math.round(dpr)));
    lines = ctx.createPattern(p, 'repeat');
  }
  img.decode().catch(() => {}).then(() => { if (img.naturalWidth) { ready = true; resize(); } });
  new ResizeObserver(resize).observe(cv);

  // ---- 指针 ----
  const P = { x: 0, y: 0, on: false };
  let mouse = false;
  addEventListener('pointermove', e => {
    if (e.pointerType !== 'mouse') return;
    mouse = true;
    P.x = e.clientX; P.y = e.clientY;
    const r = hero.getBoundingClientRect();
    P.on = P.y >= r.top && P.y <= r.bottom;
  }, { passive: true });
  document.documentElement.addEventListener('mouseleave', () => { P.on = false; });

  // 触屏：自动扫过
  let auto = null;
  if (matchMedia('(hover: none)').matches) setInterval(() => {
    if (document.hidden || mouse) return;
    const r = cv.getBoundingClientRect();
    auto = { t: performance.now(), x0: r.left + r.width * .5, y0: r.top + r.height * (.25 + Math.random() * .2), w: r.width * .16 };
  }, 4200);

  // ---- 进场扫描 ----
  let introAt = 0;
  const startIntro = () => { if (!introAt) introAt = performance.now() + CFG.introDelay; };
  addEventListener('hero:intro', startIntro);
  setTimeout(startIntro, 4000);
  const light = document.createElement('canvas'), lctx = light.getContext('2d');
  const easeIO = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

  function drawIntro(now) {
    const t = (now - introAt) / CFG.introDur;
    if (t < 0) return true;           // 还没开始：保持空白
    if (t > 1) return false;          // 结束：交给透视镜
    const band = CFG.introBand * H, glow = 70 * dpr;
    const y = -glow + easeIO(t) * (H + band + glow * 2); // 扫描线位置
    ctx.clearRect(0, 0, W, H);
    ctx.globalCompositeOperation = 'source-over';
    ctx.drawImage(img, 0, 0, W, H);
    // 线框只留在扫描线上方一段：越靠近扫描线越实，往上逐渐恢复成实体
    ctx.globalCompositeOperation = 'destination-in';
    const g = ctx.createLinearGradient(0, y - band, 0, y + 2 * dpr);
    g.addColorStop(0, 'rgba(0,0,0,0)');
    g.addColorStop(.75, 'rgba(0,0,0,.95)');
    g.addColorStop(1, 'rgba(0,0,0,1)');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    ctx.clearRect(0, y + 2 * dpr, W, H);
    // 扫描光：白色渐变，只落在人物轮廓上
    if (light.width !== W || light.height !== H) { light.width = W; light.height = H; }
    lctx.globalCompositeOperation = 'source-over';
    lctx.clearRect(0, 0, W, H);
    lctx.drawImage(img, 0, 0, W, H);
    lctx.globalCompositeOperation = 'source-in';
    const lg = lctx.createLinearGradient(0, y - glow, 0, y + glow * .35);
    lg.addColorStop(0, 'rgba(255,255,255,0)');
    lg.addColorStop(.72, 'rgba(255,255,255,.28)');
    lg.addColorStop(.86, 'rgba(255,255,255,.9)');
    lg.addColorStop(1, 'rgba(255,255,255,0)');
    lctx.fillStyle = lg; lctx.fillRect(0, y - glow, W, glow * 1.4);
    ctx.globalCompositeOperation = 'lighter';
    ctx.drawImage(light, 0, 0);
    ctx.globalCompositeOperation = 'source-over';
    drawn = true;
    return true;
  }

  const L = { x: 0, y: 0, r: 0, init: false };
  let lastX = 0, lastY = 0, speed = 0, drawn = false;

  function frame(now) {
    requestAnimationFrame(frame);
    if (!ready || document.hidden) return;
    if (introAt && introAt !== -1) { if (drawIntro(now)) return; introAt = -1; ctx.clearRect(0, 0, W, H); drawn = false; }
    else if (!introAt) return;
    const rect = cv.getBoundingClientRect();
    const sx = W / rect.width, sy = H / rect.height;

    let tx = P.x, ty = P.y, on = P.on;
    if (auto) {
      const t = (now - auto.t) / 1800;
      if (t > 1) auto = null;
      else { tx = auto.x0 + (t - .5) * 2 * auto.w; ty = auto.y0; on = t > .05 && t < .9; }
    }
    speed += (Math.min(50, Math.hypot(tx - lastX, ty - lastY)) - speed) * .1;
    lastX = tx; lastY = ty;

    const cx = (tx - rect.left) * sx, cy = (ty - rect.top) * sy;
    if (!L.init) { L.x = cx; L.y = cy; L.init = true; }
    L.x += (cx - L.x) * CFG.follow;
    L.y += (cy - L.y) * CFG.follow;
    const tr = on ? CFG.radius * dpr * (1 + CFG.grow * speed / 50) : 0;
    L.r += (tr - L.r) * (on ? .08 : .06);

    if (L.r < 1.5) { if (drawn) { ctx.clearRect(0, 0, W, H); drawn = false; } return; }

    ctx.clearRect(0, 0, W, H);
    ctx.globalCompositeOperation = 'source-over';
    // 只画透镜覆盖的矩形区域，省性能
    const x0 = Math.max(0, L.x - L.r), y0 = Math.max(0, L.y - L.r);
    const x1 = Math.min(W, L.x + L.r), y1 = Math.min(H, L.y + L.r);
    if (x1 <= x0 || y1 <= y0) return;
    const ix = img.naturalWidth / W, iy = img.naturalHeight / H;
    ctx.drawImage(img, x0 * ix, y0 * iy, (x1 - x0) * ix, (y1 - y0) * iy, x0, y0, x1 - x0, y1 - y0);

    // 柔边圆形遮罩
    ctx.globalCompositeOperation = 'destination-in';
    const g = ctx.createRadialGradient(L.x, L.y, 0, L.x, L.y, L.r);
    g.addColorStop(0, 'rgba(0,0,0,1)');
    g.addColorStop(1 - CFG.feather, 'rgba(0,0,0,1)');
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.fillRect(x0, y0, x1 - x0, y1 - y0);

    // 只在线条人物身上：细扫描线 + 缓慢下扫的光带
    ctx.globalCompositeOperation = 'source-atop';
    ctx.save();
    ctx.translate(0, (now / 60) % (3 * dpr));
    ctx.fillStyle = lines;
    ctx.fillRect(x0, y0 - 6 * dpr, x1 - x0, y1 - y0 + 12 * dpr);
    ctx.restore();
    const band = y0 + ((now / 2400) % 1) * (y1 - y0 + 80 * dpr) - 40 * dpr;
    const bg = ctx.createLinearGradient(0, band - 40 * dpr, 0, band + 40 * dpr);
    bg.addColorStop(0, 'rgba(255,176,102,0)');
    bg.addColorStop(.5, 'rgba(255,176,102,.16)');
    bg.addColorStop(1, 'rgba(255,176,102,0)');
    ctx.fillStyle = bg;
    ctx.fillRect(x0, band - 40 * dpr, x1 - x0, 80 * dpr);
    ctx.globalCompositeOperation = 'source-over';
    drawn = true;
  }
  requestAnimationFrame(frame);
})();
;

/* ==== 原 hero-v3.9.js ==== */
/* =========================================================
   HERO V3.9 · 弱化版光圈
   在 V3.8 的配置上：动画速度 0.2（用户指定），电弧、闪光、火花、光晕都调弱，
   光尘变少变慢，光圈更像缓慢呼吸的余温而不是闪电。
   ========================================================= */
(() => {
  'use strict';
  const el = document.querySelector('.hv39 .v37-ball');
  if (!el || !window.CrystalizedBall) return;
  window.CrystalizedBall(el, {
    preset: 'plasma',
    color: '#f97316',
    size: 0.7,
    speed: 0.2,          // 整体动画速度（原 1）
    crackle: 0.3,        // 电弧抖动（原 0.85）
    flares: 0.25,        // 闪光（预设 0.65）
    glow: 0.55,          // 光晕（预设 0.9）
    sparks: 0.15,        // 火花（预设 0.6）
    fill: 0.35,          // 球内光尘填充（原 0.5）
    interactive: true,
    hoverStrength: 0.25, // 鼠标影响（原 0.45）
    particleCount: 2500, // 光尘数量（原 4500）
    haze: 0.3,           // 雾感（原 0.4）
    dustSpeed: 0.5       // 光尘速度（用户指定，原 1.15）
  });
})();
;
