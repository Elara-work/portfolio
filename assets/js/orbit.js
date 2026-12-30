/* ============================================
   首页环形轨道画廊（原生 JS，无依赖）
   作品封面沿倾斜椭圆轨道绕行，带前后景深，
   中心为作品集标题；点击封面进入对应案例。
   参考 OrbitImages 组件（shape=ellipse）用原生实现。
   ============================================ */

(function () {
  const stage = document.getElementById("orbitStage");
  if (!stage || typeof WORKS === "undefined") return;

  const layer = document.getElementById("orbitLayer");
  const ring = document.getElementById("orbitRing");
  const titleEl = document.getElementById("orbitTitle");
  const subEl = document.getElementById("orbitSub");
  const moreEl = document.getElementById("orbitMore");

  const TILT = (-8 * Math.PI) / 180; // 轨道倾斜角，与 orbit.css 中 ring 一致
  const DURATION = 30 * 1000; // 绕行一圈 30 秒
  const DEPTH = 0.6; // 景深：后面最小缩到 1-DEPTH
  const COS_T = Math.cos(TILT);
  const SIN_T = Math.sin(TILT);

  const TXT = {
    zh: {
      title: "作品集",
      sub: "六组代表项目，点击封面查看案例",
      more: "查看全部作品 →",
    },
    en: {
      title: "Selected Works",
      sub: "Six featured projects — click a cover to open the case",
      more: "View all works →",
    },
  };

  let items = [];
  let rx = 340;
  let ry = 80;
  let itemSize = 90;
  let phase = -Math.PI / 2; // 起始角度：一张封面在正后方
  let lastTs = null;
  let paused = false;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function buildItems() {
    layer.innerHTML = WORKS.map(
      (w) => `
      <a class="orbit-item" href="works/case.html?id=${w.id}" title="${w[lang].title}">
        <img src="assets/img/${w.cover.image}" alt="${w[lang].title}" draggable="false">
      </a>`
    ).join("");
    items = Array.from(layer.querySelectorAll(".orbit-item"));
  }

  function setup() {
    const w = stage.clientWidth;
    itemSize = w < 640 ? 62 : 90;
    rx = Math.min(360, w / 2 - itemSize * 0.8);
    ry = Math.max(60, rx * 0.26);

    ring.style.width = rx * 2 + "px";
    ring.style.height = ry * 2 + "px";
    items.forEach((el) => {
      el.style.width = itemSize + "px";
      el.style.height = itemSize + "px";
    });

    if (reducedMotion) {
      layout(); // 静态均布，不播放动画
    } else if (lastTs === null) {
      requestAnimationFrame(tick);
    }
  }

  function layout() {
    const cx = stage.clientWidth / 2;
    const cy = stage.clientHeight / 2;
    const n = items.length;
    items.forEach((el, i) => {
      const a = phase + (i / n) * Math.PI * 2;
      const px = rx * Math.cos(a);
      const py = ry * Math.sin(a);
      // 椭圆点绕中心倾斜 TILT
      const x = cx + px * COS_T - py * SIN_T;
      const y = cy + px * SIN_T + py * COS_T;
      // 景深：sin=1 在最前（下），= -1 在最后（上）
      const d = (Math.sin(a) + 1) / 2;
      const scale = 1 - DEPTH * (1 - d);
      el.style.transform =
        `translate(${x - itemSize / 2}px, ${y - itemSize / 2}px) scale(${scale})`;
      el.style.zIndex = String(Math.round(d * 100));
      el.style.opacity = String(0.35 + 0.65 * d);
    });
  }

  function tick(ts) {
    if (lastTs === null) lastTs = ts;
    const dt = ts - lastTs;
    lastTs = ts;
    if (!paused) phase += (dt / DURATION) * Math.PI * 2;
    layout();
    requestAnimationFrame(tick);
  }

  function applyText() {
    const tx = TXT[lang] || TXT.zh;
    titleEl.textContent = tx.title;
    subEl.textContent = tx.sub;
    moreEl.textContent = tx.more;
  }

  buildItems();
  applyText();
  setup();

  // 语言切换跟随（main.js 的 toggleLang 之后更新文案）
  const langBtn = document.getElementById("langBtn");
  if (langBtn) {
    langBtn.addEventListener("click", () => setTimeout(applyText, 60));
  }

  // 悬停暂停绕行
  stage.addEventListener("mouseenter", () => (paused = true));
  stage.addEventListener("mouseleave", () => (paused = false));

  // 视口变化时重算半径
  let resizeTimer = null;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(setup, 150);
  });
})();
