/* ============================================
   订单管理页（admin.html）— 仅管理员可见
   依赖：auth.js（登录态/表格渲染）、workflow.js（规格翻译）
   前提：已在 Supabase SQL Editor 运行 get_all_orders 函数
   ============================================ */

async function renderAdminPage() {
  const root = document.getElementById("adminRoot");
  if (!root) return;

  if (!SUPABASE_READY || !window.supabase) {
    root.innerHTML = `<p class="order-empty">${t("auth.notConfigured")}</p>`;
    return;
  }
  initSupabase();
  const user = await getCloudUser();

  if (!user) {
    renderAdminLogin(root);
    return;
  }
  if (typeof ADMIN_EMAIL === "undefined" || user.email !== ADMIN_EMAIL) {
    removeUserChip();
    root.innerHTML = `<p class="order-empty">${t("admin.noAuth")}</p>`;
    return;
  }

  renderUserChip(user);
  root.innerHTML = `
    <div class="auth-welcome">
      <span>${t("auth.welcome")}${user.email}</span>
      <button class="icon-btn" id="adminLogout" title="${t("auth.logout")}">⎋</button>
    </div>
    <div style="display:flex;gap:16px;flex-wrap:wrap;margin-bottom:24px">
      <div class="info-card" style="min-width:180px">
        <h3>${t("admin.stat.count")}</h3>
        <p id="statCount" style="font-size:1.5rem;color:var(--text)">—</p>
      </div>
      <div class="info-card" style="min-width:180px">
        <h3>${t("admin.stat.revenue")}</h3>
        <p id="statRevenue" style="font-size:1.5rem;color:var(--text)">—</p>
      </div>
    </div>
    <div id="adminOrders"><p class="order-empty">${t("admin.loading")}</p></div>`;

  document.getElementById("adminLogout").onclick = async () => {
    await supabaseClient.auth.signOut();
    removeUserChip();
    renderAdminPage();
  };

  const { data, error } = await supabaseClient.rpc("get_all_orders");
  const box = document.getElementById("adminOrders");
  if (error) {
    box.innerHTML = `<p class="order-empty">${t("admin.error")}</p>`;
    return;
  }
  document.getElementById("statCount").textContent = (data || []).length;
  document.getElementById("statRevenue").textContent =
    "¥" + (data || []).reduce((s, o) => s + Number(o.total || 0), 0);
  renderOrderTable(box, data);
}

function renderAdminLogin(root) {
  root.innerHTML = `
    <div class="auth-panel">
      <p class="order-empty" style="margin-bottom:16px">${t("admin.needLogin")}</p>
      <div class="auth-form">
        <label><span>${t("auth.email")}</span><input id="adminEmail" type="email" autocomplete="email"></label>
        <label><span>${t("auth.password")}</span><input id="adminPassword" type="password" autocomplete="current-password"></label>
        <p class="auth-error" id="adminError"></p>
        <button class="btn" id="adminSubmit">${t("auth.submitLogin")}</button>
      </div>
    </div>`;
  document.getElementById("adminSubmit").onclick = async () => {
    const email = document.getElementById("adminEmail").value.trim();
    const password = document.getElementById("adminPassword").value;
    const errEl = document.getElementById("adminError");
    errEl.textContent = "";
    const { error } = await supabaseClient.auth.signInWithPassword({ email, password });
    if (error) {
      errEl.textContent = t("auth.error") + error.message;
      return;
    }
    renderAdminPage();
  };
}

renderAdminPage();
