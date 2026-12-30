/* ============================================
   全球服务范围地球（关于页）
   库：globe.gl（vendor/globe.gl.js，内置 Three.js）
   功能：点阵大陆（陆地采样点）+ DOM 胶囊城市标签
        + 杭州出发的流动弧线 + 大气光晕
   跟随网站明暗主题变色；跟随中英切换改城市标签
   注意：canvas 显示尺寸强制锁定为容器大小，
   避免 Retina（dpr=2）下按缓冲尺寸放大导致溢出
   ============================================ */

(function () {
  const el = document.getElementById("globeViz");
  if (!el || typeof Globe !== "function") return;

  // ---------- 射线法：判断经纬度是否在陆地环内 ----------
  function inRing(lng, lat, ring) {
    let inside = false;
    for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
      const xi = ring[i][0], yi = ring[i][1], xj = ring[j][0], yj = ring[j][1];
      if (yi > lat !== yj > lat && lng < ((xj - xi) * (lat - yi)) / (yj - yi) + xi) inside = !inside;
    }
    return inside;
  }
  function inLand(lng, lat, feats) {
    for (const f of feats) {
      const g = f.geometry;
      const polys = g.type === "Polygon" ? [g.coordinates] : g.coordinates;
      for (const poly of polys) {
        if (inRing(lng, lat, poly[0])) {
          let hole = false;
          for (let h = 1; h < poly.length; h++) if (inRing(lng, lat, poly[h])) { hole = true; break; }
          if (!hole) return true;
        }
      }
    }
    return false;
  }

  // ---------- 城市与弧线 ----------
  const LABEL_ALT = 0.015;
  const HUB = { lat: 30.25, lng: 120.17, zh: "杭州", en: "Hangzhou", hub: true };
  const CITIES = [
    { lat: 1.35, lng: 103.82, zh: "新加坡", en: "Singapore" },
    { lat: 35.68, lng: 139.69, zh: "东京", en: "Tokyo" },
    { lat: 51.5, lng: -0.12, zh: "伦敦", en: "London" },
    { lat: 40.71, lng: -74.0, zh: "纽约", en: "New York" },
    { lat: 37.77, lng: -122.42, zh: "旧金山", en: "San Francisco" },
    { lat: -33.87, lng: 151.21, zh: "悉尼", en: "Sydney" },
  ];
  const LABELS = [HUB, ...CITIES];
  const ARCS = CITIES.map((c) => ({
    startLat: HUB.lat,
    startLng: HUB.lng,
    endLat: c.lat,
    endLng: c.lng,
  }));

  // ---------- 主题配色（跟随深浅主题） ----------
  const PALETTES = {
    dark: {
      sphere: "#10131c",
      dots: "#9aa3b8",
      atmosphere: "#536dfe",
      arc: "#d0342c",
    },
    light: {
      sphere: "#d8d1c3",
      dots: "#4a4338",
      atmosphere: "#d0342c",
      arc: "#b02c25",
    },
  };
  const currentTheme = () =>
    document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
  // main.js 的全局 lang（let 声明在全局词法作用域，跨脚本可见）
  const curLang = () => (typeof lang !== "undefined" && lang === "en" ? "en" : "zh");

  // ---------- 尺寸 ----------
  const size = () => Math.min(560, Math.round(window.innerWidth * 0.88));
  el.style.width = size() + "px";
  el.style.height = size() + "px";

  // ---------- 初始化 ----------
  // WebGL 可用性预检
  function webglOK() {
    try {
      const c = document.createElement("canvas");
      return !!(window.WebGLRenderingContext && (c.getContext("webgl2") || c.getContext("webgl")));
    } catch (e) {
      return false;
    }
  }
  function showGlobeFallback(reason) {
    console.warn("[globe] 初始化失败：" + reason);
    el.innerHTML = "";
    const tip = document.createElement("p");
    tip.className = "globe-fallback";
    tip.textContent = curLang() === "zh"
      ? "3D 地球在此浏览器暂时无法展示。请开启浏览器硬件加速，或更换最新版 Chrome / Edge / Safari 后重试。"
      : "The 3D globe can't run in this browser. Please enable hardware acceleration or try an up-to-date Chrome / Edge / Safari.";
    el.appendChild(tip);
  }

  fetch("assets/data/land-110m.json")
    .then((r) => {
      if (!r.ok) throw new Error("HTTP " + r.status);
      return r.json();
    })
    .then((topo) => {
      if (!webglOK()) {
        showGlobeFallback("WebGL 不可用");
        return;
      }
      try {
        const land = topojson.feature(topo, topo.objects.land).features;

        // 2.2° 网格采样陆地点（约 4000 个）
        const dots = [];
        for (let lat = -84; lat <= 84; lat += 2.2) {
          for (let lng = -180; lng < 180; lng += 2.2) {
            if (inLand(lng, lat, land)) dots.push({ lat, lng });
          }
        }

        const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        const p0 = PALETTES[currentTheme()];
        const labelEls = [];

        const world = Globe({ width: size(), height: size() })(el);
      // Safari 兼容：创建后立即显式同步渲染器尺寸
      world.width(size()).height(size());

      world
        .backgroundColor("rgba(0,0,0,0)")
        .showAtmosphere(true)
        .atmosphereColor(p0.atmosphere)
        .atmosphereAltitude(0.2)
        .pointsData(dots)
        .pointLat((d) => d.lat)
        .pointLng((d) => d.lng)
        .pointColor(() => PALETTES[currentTheme()].dots)
        .pointAltitude(0.004)
        .pointRadius(0.22)
        .arcsData(ARCS)
        .arcColor(() => PALETTES[currentTheme()].arc)
        .arcStroke(0.42)
        .arcDashLength(0.4)
        .arcDashGap(0.25)
        .arcDashInitialGap(() => Math.random())
        .arcDashAnimateTime(5200)
        .arcAltitudeAutoScale(0.42)
        .htmlElementsData(LABELS)
        .htmlLat((d) => d.lat)
        .htmlLng((d) => d.lng)
        .htmlAltitude(LABEL_ALT)
        .htmlElement((d) => {
          const wrap = document.createElement("div");
          const pill = document.createElement("div");
          pill.className = "globe-city" + (d.hub ? " hub" : "");
          pill.textContent = curLang() === "zh" ? d.zh : d.en;
          wrap.appendChild(pill);
          labelEls.push({ pill, d });
          return wrap;
        });

      // 球体底色（无贴图，纯色受光 + 轻微自发光）
      const mat = world.globeMaterial();
      mat.color.set(p0.sphere);
      if (mat.emissive) mat.emissive.set(p0.sphere);
      mat.emissiveIntensity = 0.35;

      world.controls().enableZoom = false;
      world.controls().autoRotate = !reduced;
      world.controls().autoRotateSpeed = 0.32;

      // 初始视角对准中国区域，杭州/东京/新加坡标签一打开就可见
      // transitionMs=0 瞬时定位，避免与 animateIn 过渡动画在 Safari 下冲突
      world.pointOfView({ lat: 26, lng: 112, altitude: 2.4 }, 0);

      // ---------- 标签遮挡：点在球体背面时隐藏（P·C > R² 判定） ----------
      const R2 = 100 * 100;
      const cityPos = (d) => {
        const phi = (90 - d.lat) * Math.PI / 180;
        const theta = (90 - d.lng) * Math.PI / 180;
        const r = 100 * (1 + LABEL_ALT);
        return {
          x: r * Math.sin(phi) * Math.cos(theta),
          y: r * Math.cos(phi),
          z: r * Math.sin(phi) * Math.sin(theta),
        };
      };
      const updateLabels = () => {
        const c = world.camera().position;
        for (const { pill, d } of labelEls) {
          const p = cityPos(d);
          pill.style.opacity = p.x * c.x + p.y * c.y + p.z * c.z > R2 ? "1" : "0";
        }
      };
      world.controls().addEventListener("change", updateLabels);
      updateLabels();

      // ---------- 主题切换：跟随 data-theme（标签颜色走 CSS） ----------
      let theme = currentTheme();
      new MutationObserver(() => {
        const next = currentTheme();
        if (next === theme) return;
        theme = next;
        const p = PALETTES[theme];
        world.pointColor(() => p.dots);
        world.arcColor(() => p.arc);
        world.atmosphereColor(p.atmosphere);
        mat.color.set(p.sphere);
        if (mat.emissive) mat.emissive.set(p.sphere);
      }).observe(document.documentElement, {
        attributes: true,
        attributeFilter: ["data-theme"],
      });

      // ---------- 语言切换：更新胶囊文字 ----------
      document.addEventListener("elara:lang", () => {
        for (const { pill, d } of labelEls) {
          pill.textContent = curLang() === "zh" ? d.zh : d.en;
        }
      });

      // ---------- 窗口缩放 ----------
      window.addEventListener("resize", () => {
        const s = size();
        el.style.width = s + "px";
        el.style.height = s + "px";
        world.width(s).height(s);
      });
      } catch (e) {
        showGlobeFallback(e && e.message ? e.message : "未知错误");
        return;
      }
    })
    .catch((e) => {
      showGlobeFallback(e && e.message ? e.message : "陆地数据加载失败");
    });
})();
