/* ============================================
   全站逻辑：语言切换 / 主题切换 / 导航 / 作品渲染
   ============================================ */

// ---------- 状态 ----------
let lang = localStorage.getItem("site-lang") || "zh";

// ---------- 语言 ----------
function t(key) {
  return (I18N[lang] && I18N[lang][key]) || I18N.zh[key] || key;
}

function applyI18n() {
  document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    el.textContent = t(el.dataset.i18n);
  });
  const langBtn = document.getElementById("langBtn");
  if (langBtn) langBtn.textContent = lang === "zh" ? "EN" : "中";
}

function toggleLang() {
  lang = lang === "zh" ? "en" : "zh";
  localStorage.setItem("site-lang", lang);
  applyI18n();
  // 有动态内容（作品列表/案例/工作流）的页面需要重渲染
  if (typeof renderWorks === "function") renderWorks();
  if (typeof renderFeatured === "function") renderFeatured();
  if (typeof renderCase === "function" && document.getElementById("caseRoot")) renderCase();
  if (window.workflowRerender) window.workflowRerender();
  document.dispatchEvent(new Event("langChanged"));
  if (typeof renderAccountPage === "function" && document.getElementById("accountRoot")) renderAccountPage();
  // 地球等自渲染组件监听语言变化
  document.dispatchEvent(new CustomEvent("elara:lang"));
}

// ---------- 主题 ----------
function initTheme() {
  const saved = localStorage.getItem("site-theme");
  if (saved) document.documentElement.dataset.theme = saved;
}

function toggleTheme() {
  const cur = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  document.documentElement.dataset.theme = cur;
  localStorage.setItem("site-theme", cur);
}

// ---------- 导航（移动端） ----------
function initNav() {
  const btn = document.getElementById("navToggle");
  const nav = document.getElementById("siteNav");
  if (btn && nav) btn.addEventListener("click", () => nav.classList.toggle("open"));

  // 高亮当前页（把相对 href 解析成绝对路径再比较）
  const here = location.pathname.replace(/\/+$/, "") || "/";
  document.querySelectorAll("#siteNav a").forEach((a) => {
    const href = new URL(a.getAttribute("href"), location.href).pathname.replace(/\/+$/, "") || "/";
    if (href === here) a.classList.add("active");
  });
}

// ---------- 作品渲染辅助 ----------
// 根据当前页面路径计算资源相对前缀（根目录页面 vs works/ 子目录页面）
function rel() {
  return location.pathname.includes("/works/") ? "../" : "";
}

function coverHTML(cover) {
  if (cover.image) {
    return `<img src="${rel()}assets/img/${cover.image}" alt="" loading="lazy">`;
  }
  return `<div style="width:100%;height:100%;background:${cover.gradient}">${cover.label}</div>`;
}

function workCardHTML(w) {
  return `
    <a class="work-card" href="${rel()}works/case.html?id=${w.id}">
      <div class="work-cover">${coverHTML(w.cover)}</div>
      <div class="work-card-body">
        <div class="work-tags">
          <span class="work-tag accent">${CATEGORIES[w.category][lang]}</span>
          ${w.tags[lang].map((tg) => `<span class="work-tag">${tg}</span>`).join("")}
        </div>
        <h3>${w[lang].title}</h3>
        <p class="summary">${w[lang].summary}</p>
        <p class="date">${w.date}</p>
      </div>
    </a>`;
}

// ---------- 作品列表页（含分类筛选） ----------
let currentFilter = "all";

function renderWorks() {
  const bar = document.getElementById("filterBar");
  if (bar) {
    const cats = ["all", ...Object.keys(CATEGORIES)];
    bar.innerHTML = cats
      .map((c) => {
        const label = c === "all" ? t("works.filter.all") : CATEGORIES[c][lang];
        const count =
          c === "all" ? WORKS.length : WORKS.filter((w) => w.category === c).length;
        return `<button class="filter-btn${currentFilter === c ? " active" : ""}" onclick="setFilter('${c}')">${label} · ${count}</button>`;
      })
      .join("");
  }
  const root = document.getElementById("worksRoot");
  if (!root) return;
  const sorted = [...WORKS]
    .filter((w) => currentFilter === "all" || w.category === currentFilter)
    .sort((a, b) => b.date.localeCompare(a.date));
  root.innerHTML = sorted.length
    ? `<div class="work-grid">${sorted.map(workCardHTML).join("")}</div>`
    : `<p class="empty-tip">No works yet.</p>`;
}

function setFilter(c) {
  currentFilter = c;
  renderWorks();
}

// ---------- 首页精选作品 ----------
function renderFeatured() {
  const root = document.getElementById("featuredRoot");
  if (!root) return;
  const picks = WORKS.filter((w) => w.featured).sort((a, b) => b.date.localeCompare(a.date));
  root.innerHTML = picks.length
    ? `<div class="work-grid">${picks.map(workCardHTML).join("")}</div>`
    : `<p class="empty-tip">No featured works yet.</p>`;
}

// ---------- 案例详情页 ----------
function renderCase() {
  const root = document.getElementById("caseRoot");
  if (!root) return;
  const id = new URLSearchParams(location.search).get("id");
  const w = WORKS.find((x) => x.id === id) || WORKS[0];
  const c = w[lang];

  const metaHTML = `
    <div class="case-meta">
      <div><span>${t("case.meta.client")}</span><strong>${w.meta.client[lang]}</strong></div>
      <div><span>${t("case.meta.role")}</span><strong>${w.meta.role[lang]}</strong></div>
      <div><span>${t("case.meta.year")}</span><strong>${w.year}</strong></div>
    </div>`;

  const sectionsHTML = c.sections
    .map((s) => {
      const paras = s.paras.map((p) => `<p>${p}</p>`).join("");
      const gallery = s.gallery
        ? `<div class="gallery-grid">${s.gallery
            .map(
              (g) =>
                `<figure>${
                  g.image
                    ? `<div class="img-frame"><img src="${rel()}assets/img/${g.image}" alt="${g.label}" loading="lazy"></div>`
                    : `<div class="img-placeholder" style="background:${g.gradient}">${g.label}</div>`
                }<figcaption>${g.label}</figcaption></figure>`
            )
            .join("")}</div>`
        : "";
      return `<section class="case-section"><h2>${s.heading}</h2>${paras}${gallery}</section>`;
    })
    .join("");

  root.innerHTML = `
    <div class="case-hero">
      <a class="back-link" href="${rel()}works/index.html">${t("case.back")}</a>
      <div class="work-tags">
        <span class="work-tag accent">${CATEGORIES[w.category][lang]}</span>
        ${w.tags[lang].map((tg) => `<span class="work-tag">${tg}</span>`).join("")}
      </div>
      <h1>${c.title}</h1>
      <p class="summary">${c.summary}</p>
      ${metaHTML}
    </div>
    <div class="case-body">${sectionsHTML}</div>`;
}

// ---------- 启动 ----------
document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  initNav();
  applyI18n();
  renderWorks();
  renderFeatured();
  renderCase();

  const langBtn = document.getElementById("langBtn");
  const themeBtn = document.getElementById("themeBtn");
  if (langBtn) langBtn.addEventListener("click", toggleLang);
  if (themeBtn) themeBtn.addEventListener("click", toggleTheme);
});

// ---------- 图片查看器（案例图库点击看大图） ----------
function openLightbox(src, alt) {
  let lb = document.getElementById("lightbox");
  if (!lb) {
    lb = document.createElement("div");
    lb.id = "lightbox";
    lb.innerHTML = `<img alt=""><button class="lightbox-close" aria-label="close">✕</button>`;
    document.body.appendChild(lb);
    lb.addEventListener("click", (e) => {
      if (e.target === lb || e.target.classList.contains("lightbox-close")) closeLightbox();
    });
    document.addEventListener("keydown", (e) => e.key === "Escape" && closeLightbox());
  }
  const im = lb.querySelector("img");
  im.src = src;
  im.alt = alt || "";
  lb.classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeLightbox() {
  const lb = document.getElementById("lightbox");
  if (lb) lb.classList.remove("open");
  document.body.style.overflow = "";
}

document.addEventListener("click", (e) => {
  const img = e.target.closest(".img-frame img");
  if (img) openLightbox(img.currentSrc || img.src, img.alt);
});
