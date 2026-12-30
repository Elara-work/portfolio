/* ============================================
   账号与云端订单（Supabase）
   - 登录/注册/退出
   - 下单后同步云端（workflow.js 调用 pushCloudOrder）
   - orders.html 渲染当前用户的订单（行级权限隔离）
   未配置 Supabase 时所有功能优雅降级，不影响网站。
   ============================================ */

let supabaseClient = null;

function initSupabase() {
  if (SUPABASE_READY && window.supabase && !supabaseClient) {
    supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
  }
  return supabaseClient;
}

async function getCloudUser() {
  const sb = initSupabase();
  if (!sb) return null;
  const { data } = await sb.auth.getSession();
  return data?.session?.user || null;
}

// ---------- 下单后同步云端（workflow.js 调用） ----------
async function pushCloudOrder(od) {
  const sb = initSupabase();
  if (!sb) return;
  const user = await getCloudUser();
  if (!user) return; // 未登录只存本地
  const { error } = await sb.from("orders").insert({
    user_id: user.id,
    order_no: od.no,
    title: od.title,
    size: od.sizeId,
    paper: od.paperId,
    qty: od.qty,
    total: od.total,
  });
  if (error) console.warn("云端订单同步失败:", error.message);
}
window.pushCloudOrder = pushCloudOrder;

// ---------- orders.html 渲染 ----------
async function renderAccountPage() {
  const root = document.getElementById("accountRoot");
  if (!root) return;

  if (!SUPABASE_READY || !window.supabase) {
    root.innerHTML = `<p class="order-empty">${t("auth.notConfigured")}</p>`;
    return;
  }  initSupabase();
  const user = await getCloudUser();
  const flow = document.getElementById("orderFlowSection");
  if (user) {
    if (flow) flow.hidden = false;
    renderUserOrders(root, user);
  } else {
    if (flow) flow.hidden = true;
    removeUserChip();
    renderAuthPanel(root);
  }
}

function renderAuthPanel(root, mode = "login") {
  root.innerHTML = `
    <div class="auth-panel">
      <div class="auth-tabs">
        <button class="auth-tab ${mode === "login" ? "active" : ""}" data-mode="login">${t("auth.login")}</button>
        <button class="auth-tab ${mode === "register" ? "active" : ""}" data-mode="register">${t("auth.register")}</button>
      </div>
      <div class="auth-form">
        <label><span>${t("auth.email")}</span><input id="authEmail" type="email" autocomplete="email"></label>
        <label><span>${t("auth.password")}</span><input id="authPassword" type="password" autocomplete="current-password"></label>
        <p class="auth-error" id="authError"></p>
        <button class="btn" id="authSubmit">
          ${mode === "login" ? t("auth.submitLogin") : t("auth.submitRegister")}
        </button>
        <p class="auth-tip">${mode === "login" ? t("auth.switchToRegister") : t("auth.switchToLogin")}</p>
      </div>
    </div>`;

  root.querySelectorAll(".auth-tab").forEach((tab) => {
    tab.onclick = () => renderAuthPanel(root, tab.dataset.mode);
  });
  document.getElementById("authSubmit").onclick = async () => {
    const email = document.getElementById("authEmail").value.trim();
    const password = document.getElementById("authPassword").value;
    const errEl = document.getElementById("authError");
    errEl.textContent = "";
    if (!email || password.length < 6) {
      errEl.textContent = t("auth.invalid");
      return;
    }
    const sb = initSupabase();
    const fn =
      mode === "login"
        ? () => sb.auth.signInWithPassword({ email, password })
        : () => sb.auth.signUp({ email, password });
    const { error } = await fn();
    if (error) {
      errEl.textContent = t("auth.error") + error.message;
      return;
    }
    renderAccountPage();
  };
}

async function renderUserOrders(root, user) {
  renderUserChip(user);
  root.innerHTML = `
    <div class="auth-welcome">
      <span>${t("auth.welcome")}${user.email}</span>
      <button class="icon-btn" id="logoutBtn" title="${t("auth.logout")}">⎋</button>
    </div>
    <div id="cloudOrders"><p class="order-empty">${t("orders.cloud.loading")}</p></div>
    <p class="table-live">${t("orders.table.live")}</p>`;

  document.getElementById("logoutBtn").onclick = async () => {
    stopOrdersLive();
    await supabaseClient.auth.signOut();
    renderAccountPage();
  };

  await refreshOrdersTable();

  // 实时更新：云端每 15 秒轮询 + 本地订单跨标签页同步
  stopOrdersLive();
  ordersTimer = setInterval(refreshOrdersTable, 15000);
  window.addEventListener("storage", onLocalOrdersChanged);
}

// ---------- 订单表格（本地 + 云端合并，按单号去重，云端为准） ----------
let ordersTimer = null;

function stopOrdersLive() {
  if (ordersTimer) clearInterval(ordersTimer);
  ordersTimer = null;
  window.removeEventListener("storage", onLocalOrdersChanged);
}

function onLocalOrdersChanged(e) {
  if (e.key === ORDER_KEY) refreshOrdersTable();
}

async function refreshOrdersTable() {
  const box = document.getElementById("cloudOrders");
  if (!box || !supabaseClient) return;
  const { data, error } = await supabaseClient
    .from("orders")
    .select("*")
    .order("paid_at", { ascending: false });
  if (error) {
    box.innerHTML = `<p class="order-empty">${t("orders.cloud.error")}</p>`;
    return;
  }
  renderOrderTable(box, data);
}

function mergedOrders(cloud) {
  const map = new Map();
  (getOrder().orders || []).forEach((o) =>
    map.set(o.no, {
      order_no: o.no,
      title: o.title,
      size: o.sizeId,
      paper: o.paperId,
      qty: o.qty,
      total: o.total,
      paid_at: new Date(o.paidAt).toISOString(),
    })
  );
  (cloud || []).forEach((o) => map.set(o.order_no, o));
  return [...map.values()].sort(
    (a, b) => new Date(b.paid_at) - new Date(a.paid_at)
  );
}

function renderOrderTable(box, cloud) {
  const rows = mergedOrders(cloud);
  if (!rows.length) {
    box.innerHTML = `
      <p class="order-empty">${t("orders.cloud.empty")}</p>
      <div style="text-align:center;margin-top:16px">
        <button class="btn" id="startOrderBtn">${t("orders.cloud.go")}</button>
      </div>`;
    const startBtn = document.getElementById("startOrderBtn");
    if (startBtn && typeof openStep === "function") {
      startBtn.onclick = () => openStep(1);
    }
    return;
  }
  box.innerHTML = `
    <div class="table-wrap">
      <table class="order-table">
        <thead>
          <tr>
            <th>${t("orders.th.no")}</th>
            <th>${t("orders.design")}</th>
            <th>${t("orders.spec")}</th>
            <th>${t("orders.qty")}</th>
            <th>${t("orders.total")}</th>
            <th>${t("orders.status")}</th>
            <th>${t("orders.ship")}</th>
          </tr>
        </thead>
        <tbody>
          ${rows
            .map((od) => {
              const s = SIZE_OPTS.find((x) => x.id === od.size);
              const p = PAPER_OPTS.find((x) => x.id === od.paper);
              const paid = new Date(od.paid_at).getTime();
              return `<tr>
                <td class="mono">${od.order_no}</td>
                <td>${od.title || "—"}</td>
                <td>${s ? s[lang] : od.size || "—"} · ${p ? p[lang] : od.paper || "—"}</td>
                <td>${od.qty}</td>
                <td>¥${od.total}</td>
                <td><span class="order-state">${orderStatus(paid)}</span></td>
                <td>${shipDate(paid)}</td>
              </tr>`;
            })
            .join("")}
        </tbody>
      </table>
    </div>`;
}

// ---------- 右上角用户标识 ----------
function renderUserChip(user) {
  const actions = document.querySelector(".header-actions");
  if (!actions) return;
  removeUserChip();
  if (!user) return;
  const chip = document.createElement("span");
  chip.className = "user-chip";
  chip.title = user.email;
  chip.innerHTML = `
    <span class="user-avatar">${user.email[0].toUpperCase()}</span>
    <span class="user-email">${user.email.split("@")[0].slice(0, 16)}</span>`;
  actions.insertBefore(chip, actions.firstChild);
}

function removeUserChip() {
  document.querySelectorAll(".user-chip").forEach((el) => el.remove());
}

document.addEventListener("DOMContentLoaded", renderAccountPage);
