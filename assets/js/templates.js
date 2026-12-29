/* ============================================
   模板库页（templates.html）
   分类 Tab + 模板卡片，一键选用模板跳转下单流程
   ============================================ */

function renderTemplateLib() {
  const tabs = document.getElementById("tplTabs");
  const lib = document.getElementById("tplLib");
  if (!tabs || !lib) return;

  const cur = localStorage.getItem("tpl-cat") || "all";
  const cats = [["all", t("tpl.all")], ...Object.entries(CATEGORIES)];
  tabs.innerHTML = cats
    .map(
      ([id, label]) =>
        `<button class="cat-tab ${cur === id ? "active" : ""}" data-cat="${id}">${
          typeof label === "object" ? label[lang] : label
        }</button>`
    )
    .join("");

  const list = WORKS.filter((w) => cur === "all" || w.category === cur);
  lib.innerHTML = list.length
    ? `<div class="works-grid">${list
        .map(
          (w) => `
      <article class="work-card">
        <a class="work-cover" href="works/case.html?id=${w.id}">
          <img src="assets/img/${w.cover.image}" alt="${w[lang].title}">
        </a>
        <div class="work-info">
          <span class="work-cat">${CATEGORIES[w.category]?.[lang] || ""}</span>
          <h3>${w[lang].title}</h3>
          <p>${w[lang].summary || ""}</p>
          <button class="btn tpl-use" data-tpl="${w.id}">${t("tpl.use")}</button>
        </div>
      </article>`
        )
        .join("")}</div>`
    : `<p class="order-empty">${t("tpl.empty")}</p>`;

  tabs.querySelectorAll(".cat-tab").forEach((tab) => {
    tab.onclick = () => {
      localStorage.setItem("tpl-cat", tab.dataset.cat);
      renderTemplateLib();
    };
  });

  lib.querySelectorAll(".tpl-use").forEach((btn) => {
    btn.onclick = () => {
      saveOrder({ tpl: btn.dataset.tpl, draft: false });
      location.href = "services.html";
    };
  });
}

document.addEventListener("DOMContentLoaded", renderTemplateLib);
