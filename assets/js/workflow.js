/* ============================================
   服务流程工作流（4 步可执行节点）
   状态存储在 localStorage，四步串联：
   01 需求沟通（智能小助手）→ 02 选模板定稿
   → 03 打样确认 → 04 计价支付/发货
   注意：支付为前端演示模拟，正式收款需接入支付接口
   ============================================ */

const ORDER_KEY = "elara-order";

function getOrder() {
  try {
    return JSON.parse(localStorage.getItem(ORDER_KEY) || "{}");
  } catch {
    return {};
  }
}

function saveOrder(patch) {
  const o = { ...getOrder(), ...patch };
  localStorage.setItem(ORDER_KEY, JSON.stringify(o));
  refreshBadges();
  return o;
}

// ---------- 价格参数 ----------
const SIZE_OPTS = [
  { id: "card", unit: 1,  zh: "名片 90×54mm",  en: "Card 90×54mm" },
  { id: "a5",   unit: 2,  zh: "A5 148×210mm",  en: "A5 148×210mm" },
  { id: "a4",   unit: 3,  zh: "A4 210×297mm",  en: "A4 210×297mm" },
  { id: "book", unit: 15, zh: "画册 A4 · 12P", en: "Booklet A4 · 12P" },
];
const PAPER_OPTS = [
  { id: "coated",  mult: 1,   zh: "铜版纸", en: "Coated stock" },
  { id: "special", mult: 1.6, zh: "特种纸", en: "Specialty stock" },
  { id: "art",     mult: 2.2, zh: "艺术纸", en: "Art paper" },
];

function calcPrice(sizeId, paperId, qty) {
  const s = SIZE_OPTS.find((x) => x.id === sizeId) || SIZE_OPTS[0];
  const p = PAPER_OPTS.find((x) => x.id === paperId) || PAPER_OPTS[0];
  const tier = qty < 100 ? 1.25 : qty <= 500 ? 1 : 0.85;
  return { total: Math.round(s.unit * p.mult * qty * tier), s, p };
}

function shipDate(from) {
  const fmt = (d) => {
    const dt = new Date(d);
    return lang === "zh"
      ? `${dt.getMonth() + 1}月${dt.getDate()}日`
      : dt.toLocaleDateString("en-US", { month: "short", day: "numeric" });
  };
  const a = new Date(from).getTime() + 3 * 864e5;
  const b = new Date(from).getTime() + 5 * 864e5;
  return `${fmt(a)} – ${fmt(b)}`;
}

// ---------- 弹窗 ----------
let wfStep = null;

function openStep(n) {
  wfStep = n;
  document.getElementById("wfTitle").textContent = t("wf.s" + n + ".title");
  document.getElementById("wfOverlay").hidden = false;
  renderStep(n);
}

function closeModal() {
  document.getElementById("wfOverlay").hidden = true;
  wfStep = null;
}

function renderStep(n) {
  [{ 1: renderStep1, 2: renderStep2, 3: renderStep3, 4: renderStep4 }][0][n]();
}

// ---------- 01 智能小助手 ----------
const CHAT_RULES = [
  { kw: ["名片", "card"], zh: "名片是我们做得最多的品类：90×54mm 标准尺寸，特种纸或铜版纸都行，100 张起印，正常 3-5 天交货。可以告诉我你大概想印多少张、什么风格吗？", en: "Business cards are our most common item: 90×54mm, coated or specialty stock, minimum 100, delivered in 3–5 days. Roughly how many would you like, and in what style?" },
  { kw: ["海报", "poster"], zh: "海报常用 A4 或 A5，艺术纸印刷效果最好。数量越大单价越低。需要我先看看你的海报内容是什么主题吗？", en: "Posters are usually A4 or A5, and art paper gives the best result. Larger runs lower the unit price. What's the theme of your poster?" },
  { kw: ["画册", "booklet"], zh: "画册支持骑马钉或胶装，常用规格是 A4 12 页。页数必须为 4 的倍数，内容多的话我们可以先排一版信息分布。", en: "Booklets can be saddle-stitched or perfect-bound, typically A4 with 12 pages. Page count must be a multiple of 4 — we can plan the page distribution first." },
  { kw: ["包装", "packaging"], zh: "包装盒从刀版设计到模切成型一条线完成。告诉我产品的大概尺寸和预算，我来推荐盒型和纸张。", en: "Packaging covers dieline design through die-cut forming. Tell me the product's rough size and budget, and I'll suggest a box type and stock." },
  { kw: ["价格", "报价", "多少钱", "price", "cost"], zh: "价格按「尺寸 × 纸张 × 数量」计算，在流程第 04 步选好参数后系统会实时算出预估费用，先不用有心理负担～", en: "Pricing = size × paper × quantity. Step 04 calculates a live estimate once you pick the specs — no pressure at all." },
  { kw: ["时间", "多久", "交期", "发货", "delivery", "days"], zh: "正常节奏：设计定稿 1-2 天，打样 1 天，批量印刷 2-3 天。支付成功后页面会显示预计发货日期。", en: "Typical timeline: design 1–2 days, proofing 1 day, bulk printing 2–3 days. The estimated ship date shows right after payment." },
  { kw: ["纸", "paper", "工艺"], zh: "常用三种纸：铜版纸（经济）、特种纸（手感好）、艺术纸（质感最佳，可做烫金）。不确定的话选特种纸，性价比最高。", en: "Three common stocks: coated (economical), specialty (nice hand feel), art paper (best texture, foil possible). If unsure, specialty stock is the best value." },
  { kw: ["你好", "您好", "hi", "hello", "在吗"], zh: "你好！我是 Elara 的智能小助手，可以帮你解答印刷相关的问题，比如产品类型、价格、交期。想做什么产品？", en: "Hi! I'm Elara's assistant. I can answer printing questions — products, pricing, timelines. What would you like to make?" },
];
const CHAT_FALLBACK = {
  zh: "这个问题我记下了，人工客服会在沟通后补充细节。你也可以直接点下面的按钮去选模板，先看看效果～",
  en: "Noted! A human colleague will follow up on the details. You can also pick a template below to see results first.",
};

function botReply(text) {
  const low = text.toLowerCase();
  const hit = CHAT_RULES.find((r) => r.kw.some((k) => low.includes(k)));
  return hit ? hit[lang] : CHAT_FALLBACK[lang];
}

function renderStep1() {
  const o = getOrder();
  const chat = o.chat || [];
  const body = document.getElementById("wfBody");
  body.innerHTML = `
    <div class="chat-box" id="chatBox">
      ${chat.map((m) => `<div class="msg ${m.who}">${m.text}</div>`).join("")}
    </div>
    <div class="chat-input-row">
      <input id="chatInput" placeholder="${t("wf.s1.placeholder")}">
      <button class="btn" id="chatSend">${t("wf.s1.send")}</button>
    </div>
    <div class="wf-actions">
      <button class="btn" id="goStep2">${t("wf.s1.start")}</button>
    </div>`;

  const box = document.getElementById("chatBox");
  box.scrollTop = box.scrollHeight;
  if (!chat.length) {
    pushMsg("bot", lang === "zh"
      ? "你好，我是智能小助手 🤖 想做什么产品？名片 / 海报 / 画册 / 包装，直接说就行～"
      : "Hi, I'm the assistant 🤖 What are you making? Business cards / posters / booklets / packaging — just tell me.");
  }

  const send = () => {
    const input = document.getElementById("chatInput");
    const text = input.value.trim();
    if (!text) return;
    const o2 = getOrder();
    const chat2 = [...(o2.chat || []), { who: "user", text }, { who: "bot", text: botReply(text) }];
    saveOrder({ chat: chat2, step1Done: true });
    renderStep(1);
  };
  document.getElementById("chatSend").onclick = send;
  document.getElementById("chatInput").onkeydown = (e) => e.key === "Enter" && send();
  document.getElementById("goStep2").onclick = () => openStep(2);
}

function pushMsg(who, text) {
  const o = getOrder();
  saveOrder({ chat: [...(o.chat || []), { who, text }], step1Done: true });
  renderStep(1);
}

// ---------- 02 选模板定稿 ----------
function renderStep2() {
  const o = getOrder();
  const body = document.getElementById("wfBody");
  const tplGrid = WORKS.map(
    (w) => `
    <button class="tpl-card ${o.tpl === w.id ? "selected" : ""}" data-tpl="${w.id}">
      <img src="assets/img/${w.cover.image}" alt="">
      <span>${w[lang].title}</span>
    </button>`
  ).join("");

  const f = o.fields || {};
  const isCard = o.tpl === "elara-business-card";
  body.innerHTML = `
    <p class="wf-desc">${t("wf.s2.pick")}</p>
    <div class="tpl-grid">${tplGrid}</div>
    ${
      isCard
        ? `<div class="style-picker"><span>${t("wf.s2.style")}</span>
        ${["dark", "light", "mint"]
          .map(
            (s) =>
              `<button class="style-chip ${(o.cardStyle || "dark") === s ? "selected" : ""}" data-style="${s}">${t("wf.s2.style_" + s)}</button>`
          )
          .join("")}
    </div>`
        : ""
    }
    <div class="wf-form">
      <label><span>${t("wf.s2.f.title")}</span><input id="fTitle" value="${f.title || ""}"></label>
      <label><span>${t("wf.s2.f.sub")}</span><input id="fSub" value="${f.sub || ""}"></label>
      <label><span>${t("wf.s2.f.contact")}</span><input id="fContact" value="${f.contact || ""}"></label>
    </div>
    <div id="previewBox"></div>
    <div class="wf-actions">
      <button class="btn" id="genBtn">${t("wf.s2.generate")}</button>
      <button class="btn" id="okBtn" ${o.draft ? "" : "disabled"}>${t("wf.s2.confirm")}</button>
    </div>
    ${o.draft ? `<p class="wf-ok-tip">${t("wf.s2.done")}</p>` : ""}`;

  body.querySelectorAll(".tpl-card").forEach((c) => {
    c.onclick = () => {
      saveOrder({ tpl: c.dataset.tpl, draft: false });
      renderStep(2);
    };
  });

  body.querySelectorAll(".style-chip").forEach((chip) => {
    chip.onclick = () => {
      saveOrder({ cardStyle: chip.dataset.style });
      renderStep(2);
    };
  });

  document.getElementById("genBtn").onclick = () => {
    const fields = {
      title: document.getElementById("fTitle").value.trim(),
      sub: document.getElementById("fSub").value.trim(),
      contact: document.getElementById("fContact").value.trim(),
    };
    const o2 = getOrder();
    if (!o2.tpl) return alert(t("wf.s2.needTemplate"));
    if (!fields.title) return alert(t("wf.s2.needTitle"));
    saveOrder({ fields, preview: true });
    showPreview(fields);
  };
  document.getElementById("okBtn").onclick = () => {
    saveOrder({ step2Done: true });
    openStep(3);
  };

  if (o.preview && o.fields) showPreview(o.fields);
}

// 名片二维码占位图（固定纹理的装饰性 QR）
function qrSvg(dark = "#161616") {
  let seed = 7;
  const rnd = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
  let m = "";
  for (let y = 0; y < 21; y++)
    for (let x = 0; x < 21; x++) {
      const inFinder = (x < 7 && y < 7) || (x > 13 && y < 7) || (x < 7 && y > 13);
      if (!inFinder && rnd() > 0.52) m += `<rect x="${x}" y="${y}" width="1" height="1"/>`;
    }
  const finder = (x, y) =>
    `<g transform="translate(${x},${y})"><rect width="7" height="7" fill="${dark}"/><rect x="1" y="1" width="5" height="5" fill="#fff"/><rect x="2" y="2" width="3" height="3" fill="${dark}"/></g>`;
  return `<svg viewBox="0 0 21 21" xmlns="http://www.w3.org/2000/svg" fill="${dark}" shape-rendering="crispEdges">${m}${finder(0, 0)}${finder(14, 0)}${finder(0, 14)}</svg>`;
}

function showPreview(f) {
  const o = getOrder();
  const w = WORKS.find((x) => x.id === o.tpl) || WORKS[0];

  // 名片模板：按参考图复刻的三种排版
  if (w.id === "elara-business-card") {
    const rows = f.contact
      ? f.contact.split(/[\/;；,，\n]+/).map((s) => s.trim()).filter(Boolean)
      : ["elarazxt@gmail.com", "138 0000 0000", "www.elara-design.work", "杭州市设计路88号"];
    const ic = (r) =>
      /@|邮|mail/i.test(r) ? "✉" : /www|http|站|web/i.test(r) ? "◎" : /\d{3}|电话|手机/.test(r) ? "✆" : "◉";
    const style = o.cardStyle || "dark";
    const rowsHtml = rows
      .map((r) => `<div class="bc-row"><span>${r}</span><i>${ic(r)}</i></div>`)
      .join("");
    const tag = `<span class="bc-tag">TEMPLATE · ${w.id}</span>`;

    let html;
    if (style === "dark") {
      html = `
        <div class="bc bc--dark">
          <div class="bc-left">
            <svg class="bc-mark" viewBox="0 0 24 24"><path d="M12 2.5 L21.5 21 H2.5 Z" fill="#E3A63B"/><path d="M12 9.5 L17 19 H7 Z" fill="#111"/></svg>
            <span class="bc-word">ELARA</span>
          </div>
          <div class="bc-right">
            <div class="bc-name">${f.title}</div>
            ${f.sub ? `<div class="bc-role">${f.sub}</div>` : ""}
            <div class="bc-rows">${rowsHtml}</div>
          </div>
          ${tag}
        </div>`;
    } else {
      html = `
        <div class="bc bc--${style}">
          <div class="bc-hello">Elara</div>
          <div class="bc-qr">${qrSvg()}</div>
          <div class="bc-side">${rowsHtml}</div>
          ${tag}
        </div>`;
    }
    document.getElementById("previewBox").innerHTML = html;
  } else {
    document.getElementById("previewBox").innerHTML = `
      <div class="tpl-preview" style="background-image:linear-gradient(rgba(20,15,10,.35),rgba(20,15,10,.55)),url('assets/img/${w.cover.image}')">
        <strong>${f.title}</strong>
        ${f.sub ? `<span>${f.sub}</span>` : ""}
        ${f.contact ? `<em>${f.contact}</em>` : ""}
        <i>TEMPLATE · ${w.id}</i>
      </div>`;
  }
  const ok = document.getElementById("okBtn");
  if (ok) ok.disabled = false;
}

// ---------- 03 打样确认 ----------
function renderStep3() {
  const o = getOrder();
  const body = document.getElementById("wfBody");

  if (!o.step2Done && !o.draft) {
    body.innerHTML = `
      <p class="wf-desc">${t("wf.s3.needStep2")}</p>
      <div class="wf-actions"><button class="btn" id="back2">${t("wf.goto")} 02</button></div>`;
    document.getElementById("back2").onclick = () => openStep(2);
    return;
  }

  const w = WORKS.find((x) => x.id === o.tpl) || WORKS[0];
  const samples = [
    { id: "main", label: `${t("wf.s3.sampleMain")} · ${o.fields?.title || w[lang].title}` },
    { id: "color", label: t("wf.s3.sampleColor") },
    { id: "info", label: t("wf.s3.sampleInfo") },
  ];
  const picked = o.proofs || [];
  body.innerHTML = `
    <p class="wf-desc">${t("wf.s3.desc")}</p>
    <div class="proof-list">
      ${samples
        .map(
          (s) => `
        <label class="proof-item ${picked.includes(s.id) ? "checked" : ""}">
          <input type="checkbox" value="${s.id}" ${picked.includes(s.id) ? "checked" : ""}>
          <span>${s.label}</span>
        </label>`
        )
        .join("")}
    </div>
    <div class="wf-actions">
      <button class="btn" id="proofSubmit">${t("wf.s3.submit")}</button>
    </div>
    ${o.step3Done ? `<p class="wf-ok-tip">${t("wf.s3.done")}</p>` : ""}`;

  body.querySelectorAll(".proof-item input").forEach((cb) => {
    cb.onchange = () => cb.closest(".proof-item").classList.toggle("checked", cb.checked);
  });
  document.getElementById("proofSubmit").onclick = () => {
    const ids = [...body.querySelectorAll(".proof-item input:checked")].map((c) => c.value);
    if (!ids.length) return alert(t("wf.s3.pickOne"));
    saveOrder({ proofs: ids, step3Done: true });
    renderStep(3);
  };
}

// ---------- 04 计价 / 支付 / 发货 ----------
function renderStep4() {
  const o = getOrder();
  const body = document.getElementById("wfBody");

  if (o.pay) {
    body.innerHTML = `
      <div class="pay-success">
        <div class="pay-badge">✓</div>
        <h3>${t("wf.s4.paid")}</h3>
        <dl class="order-info">
          <div><dt>${t("wf.s4.orderNo")}</dt><dd>${o.pay.no}</dd></div>
          <div><dt>${t("wf.s4.total")}</dt><dd>¥${o.pay.total}</dd></div>
          <div><dt>${t("wf.s4.ship")}</dt><dd>${shipDate(o.pay.paidAt)}</dd></div>
        </dl>
        <p class="wf-demo">${t("wf.demo")}</p>
        <div class="wf-actions">
          <button class="btn" id="viewOrders">${t("orders.view")}</button>
          <button class="btn" id="restart">${t("wf.s4.newOrder")}</button>
        </div>
      </div>`;
    document.getElementById("restart").onclick = () => {
      const orders = getOrder().orders || [];
      localStorage.removeItem(ORDER_KEY);
      if (orders.length) saveOrder({ orders });
      refreshBadges();
      openStep(1);
    };
    document.getElementById("viewOrders").onclick = () => {
      closeModal();
      document.getElementById("ordersList")?.scrollIntoView({ behavior: "smooth", block: "center" });
    };
    return;
  }

  if (!o.step3Done) {
    body.innerHTML = `
      <p class="wf-desc">${t("wf.s4.needStep3")}</p>
      <div class="wf-actions"><button class="btn" id="back3">${t("wf.goto")} 03</button></div>`;
    document.getElementById("back3").onclick = () => openStep(3);
    return;
  }

  const cur = o.order || { size: "card", paper: "special", qty: 100 };
  body.innerHTML = `
    <div class="wf-form">
      <label><span>${t("wf.s4.size")}</span>
        <select id="oSize">${SIZE_OPTS.map((s) => `<option value="${s.id}" ${cur.size === s.id ? "selected" : ""}>${s[lang]} · ¥${s.unit}/${t("wf.s4.unit")}</option>`).join("")}</select>
      </label>
      <label><span>${t("wf.s4.paper")}</span>
        <select id="oPaper">${PAPER_OPTS.map((p) => `<option value="${p.id}" ${cur.paper === p.id ? "selected" : ""}>${p[lang]} ×${p.mult}</option>`).join("")}</select>
      </label>
      <label><span>${t("wf.s4.qty")}</span>
        <input id="oQty" type="number" min="1" value="${cur.qty}">
      </label>
    </div>
    <div class="price-box"><span>${t("wf.s4.total")}</span><strong id="priceVal">—</strong></div>
    <div class="wf-actions">
      <button class="btn" id="payBtn">${t("wf.s4.pay")}</button>
    </div>
    <p class="wf-demo">${t("wf.demo")}</p>`;

  const update = () => {
    const size = document.getElementById("oSize").value;
    const paper = document.getElementById("oPaper").value;
    const qty = Math.max(1, parseInt(document.getElementById("oQty").value, 10) || 1);
    const { total } = calcPrice(size, paper, qty);
    document.getElementById("priceVal").textContent = "¥" + total;
    saveOrder({ order: { size, paper, qty } });
  };
  ["oSize", "oPaper", "oQty"].forEach((id) => {
    document.getElementById(id).onchange = update;
    document.getElementById(id).oninput = update;
  });
  update();

  document.getElementById("payBtn").onclick = () => {
    const { size, paper } = getOrder().order;
    const qty = Math.max(1, parseInt(document.getElementById("oQty").value, 10) || 1);
    const { total } = calcPrice(size, paper, qty);
    const o2 = getOrder();
    const newOrder = {
      no: "EL" + Date.now().toString().slice(-8),
      total,
      paidAt: Date.now(),
      sizeId: size,
      paperId: paper,
      qty,
      title: o2.fields?.title || "",
    };
    saveOrder({
      pay: { no: newOrder.no, total, paidAt: newOrder.paidAt },
      orders: [...(o2.orders || []), newOrder],
      step4Done: true,
    });
    // 已登录用户自动同步到云端数据库（未配置/未登录则仅存本地）
    if (window.pushCloudOrder) window.pushCloudOrder(newOrder);
    renderStep(4);
  };
}

// ---------- 我的订单 ----------
function orderStatus(paidAt) {
  return Date.now() > paidAt + 5 * 864e5 ? t("orders.shipped") : t("orders.making");
}

function renderOrders() {
  const root = document.getElementById("ordersList");
  if (!root) return;
  const orders = [...(getOrder().orders || [])].sort((a, b) => b.paidAt - a.paidAt);

  if (!orders.length) {
    root.innerHTML = `<p class="order-empty">${t("orders.empty")}</p>`;
    return;
  }

  root.innerHTML = orders
    .map((od) => {
      const s = SIZE_OPTS.find((x) => x.id === od.sizeId);
      const p = PAPER_OPTS.find((x) => x.id === od.paperId);
      return `
      <div class="order-card">
        <div class="order-head">
          <strong>${od.no}</strong>
          <span class="order-state">${orderStatus(od.paidAt)}</span>
        </div>
        <dl class="order-info">
          <div><dt>${t("orders.design")}</dt><dd>${od.title || "—"}</dd></div>
          <div><dt>${t("orders.spec")}</dt><dd>${s ? s[lang] : "—"} · ${p ? p[lang] : "—"}</dd></div>
          <div><dt>${t("orders.qty")}</dt><dd>${od.qty}</dd></div>
          <div><dt>${t("orders.total")}</dt><dd>¥${od.total}</dd></div>
          <div><dt>${t("orders.ship")}</dt><dd>${shipDate(od.paidAt)}</dd></div>
        </dl>
      </div>`;
    })
    .join("");
}

// 兼容：把旧版本单独存的 pay 迁移进 orders 数组
function migrateOldPay() {
  const o = getOrder();
  if (o.pay && !(o.orders || []).length) {
    saveOrder({
      orders: [
        {
          no: o.pay.no,
          total: o.pay.total,
          paidAt: o.pay.paidAt,
          sizeId: o.order?.size,
          paperId: o.order?.paper,
          qty: o.order?.qty,
          title: o.fields?.title || "",
        },
      ],
    });
  }
}

// ---------- 服务页步骤卡状态标记 ----------
function refreshBadges() {
  renderOrders();
  const o = getOrder();
  document.querySelectorAll("[data-step]").forEach((card) => {
    const n = +card.dataset.step;
    let el = card.querySelector(".step-status");
    if (!el) {
      el = document.createElement("p");
      el.className = "step-status";
      card.appendChild(el);
    }
    const done = { 1: o.step1Done, 2: o.step2Done, 3: o.step3Done, 4: o.step4Done }[n];
    el.textContent = done ? "✓ " + t("wf.badge.done") : t("wf.hint");
    el.classList.toggle("done", !!done);
  });
}

window.workflowRerender = () => {
  refreshBadges();
  if (wfStep && !document.getElementById("wfOverlay").hidden) renderStep(wfStep);
};

document.addEventListener("DOMContentLoaded", () => {
  migrateOldPay();
  document.querySelectorAll("[data-step]").forEach((card) => {
    card.classList.add("clickable");
    card.addEventListener("click", () => openStep(+card.dataset.step));
  });
  // 弹窗元素只在 services.html 存在，其他页面引用本文件时跳过
  document.getElementById("wfClose")?.addEventListener("click", closeModal);
  document.getElementById("wfOverlay")?.addEventListener("click", (e) => {
    if (e.target.id === "wfOverlay") closeModal();
  });
  refreshBadges();
});
