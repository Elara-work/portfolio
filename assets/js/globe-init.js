/* ============================================
   全球服务范围点阵地球（关于页）
   库：cobe（assets/js/vendor/cobe.js，5KB WebGL）
   交互：自动旋转；系统开启"减弱动态效果"时静止
   ============================================ */

(function () {
  const canvas = document.getElementById("globeCanvas");
  // esbuild 打包后全局是 { default: fn }，兼容两种形态
  const GlobeLib = window.Globe;
  const globeFn = typeof GlobeLib === "function" ? GlobeLib : GlobeLib && GlobeLib.default;
  if (!canvas || typeof globeFn !== "function") return;

  // 站点朱红 #d0342c
  const accent = [0.82, 0.2, 0.17];
  const markers = [
    { location: [30.25, 120.17], size: 0.09 },  // 杭州 · 本地
    { location: [1.35, 103.82], size: 0.05 },   // 新加坡
    { location: [35.68, 139.69], size: 0.05 },  // 东京
    { location: [51.5, -0.12], size: 0.05 },    // 伦敦
    { location: [40.71, -74.0], size: 0.05 },   // 纽约
    { location: [37.77, -122.42], size: 0.05 }, // 旧金山
    { location: [-33.87, 151.21], size: 0.05 }, // 悉尼
  ];

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  let phi = 4.4;
  let size = 0;

  globeFn(canvas, {
    devicePixelRatio: dpr,
    phi: phi,
    theta: 0.25,
    dark: 1,
    diffuse: 1.4,
    mapSamples: 16000,
    mapBrightness: 5,
    baseColor: [0.24, 0.21, 0.18],
    markerColor: accent,
    glowColor: [0.12, 0.1, 0.09],
    markers: markers,
    onRender: function (state) {
      const w = Math.round(canvas.offsetWidth * dpr);
      if (w && w !== size) {
        size = w;
        state.width = w;
        state.height = w;
      }
      if (!reduced) phi += 0.004;
      state.phi = phi;
    },
  });
})();
