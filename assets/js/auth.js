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
  }
  initSupabase();
  const user = await getCloudUser();
  user ? renderUserOrders(root, user) : renderAuthPanel(root);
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
  root.innerHTML = `
    <div class="auth-welcome">
      <span>${t("auth.welcome")}${user.email}</span>
      <button class="icon-btn" id="logoutBtn" title="${t("auth.logout")}">⎋</button>
    </div>
    <div id="cloudOrders"><p class="order-empty">${t("orders.cloud.loading")}</p></div>`;

  document.getElementById("logoutBtn").onclick = async () => {
    await supabaseClient.auth.signOut();
    renderAccountPage();
  };

  const sb = initSupabase();
  const { data, error } = await sb
    .from("orders")
    .select("*")
    .order("paid_at", { ascending: false });

  const box = document.getElementById("cloudOrders");
  if (error) {
    box.innerHTML = `<p class="order-empty">${t("orders.cloud.error")}</p>`;
    return;
  }
  if (!data?.length) {
    box.innerHTML = `
      <p class="order-empty">${t("orders.cloud.empty")}</p>
      <div style="text-align:center;margin-top:16px">
        <a class="btn" href="services.html">${t("orders.cloud.go")}</a>
      </div>`;
    return;
  }
  box.innerHTML = data
    .map((od) => {
      const s = SIZE_OPTS.find((x) => x.id === od.size);
      const p = PAPER_OPTS.find((x) => x.id === od.paper);
      return `
      <div class="order-card">
        <div class="order-head">
          <strong>${od.order_no}</strong>
          <span class="order-state">${orderStatus(new Date(od.paid_at).getTime())}</span>
        </div>
        <dl class="order-info">
          <div><dt>${t("orders.design")}</dt><dd>${od.title || "—"}</dd></div>
          <div><dt>${t("orders.spec")}</dt><dd>${s ? s[lang] : od.size || "—"} · ${p ? p[lang] : od.paper || "—"}</dd></div>
          <div><dt>${t("orders.qty")}</dt><dd>${od.qty}</dd></div>
          <div><dt>${t("orders.total")}</dt><dd>¥${od.total}</dd></div>
          <div><dt>${t("orders.ship")}</dt><dd>${shipDate(new Date(od.paid_at).getTime())}</dd></div>
        </dl>
      </div>`;
    })
    .join("");
}

document.addEventListener("DOMContentLoaded", renderAccountPage);
