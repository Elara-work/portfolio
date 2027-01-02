/* ============================================
   留言板（contact.html）
   - 任何人可留言（匿名写入 Supabase messages 表）
   - 留言公开展示，最新在前
   - 输出前做 HTML 转义，防 XSS
   ============================================ */

function esc(s) {
  return String(s || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function boardClient() {
  if (SUPABASE_READY && window.supabase) {
    return window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
  }
  return null;
}

function fmtBoardDate(iso) {
  const d = new Date(iso);
  return lang === "zh"
    ? `${d.getFullYear()}年${d.getMonth() + 1}月${d.getDate()}日`
    : d.toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" });
}

async function loadMessages(sb, listBox) {
  const { data, error } = await sb
    .from("messages")
    .select("name, contact, content, created_at")
    .order("created_at", { ascending: false })
    .limit(50);
  if (error) {
    listBox.innerHTML = `<p class="board-empty">${t("board.error")}</p>`;
    return;
  }
  if (!data || !data.length) {
    listBox.innerHTML = `<p class="board-empty">${t("board.empty")}</p>`;
    return;
  }
  listBox.innerHTML = data
    .map(
      (m) => `
      <div class="board-item">
        <div class="board-head">
          <span class="board-name">${esc(m.name)}</span>
          <span class="board-date">${fmtBoardDate(m.created_at)}</span>
        </div>
        <p class="board-content">${esc(m.content)}</p>
      </div>`
    )
    .join("");
}

function renderBoard() {
  const root = document.getElementById("boardRoot");
  if (!root) return;
  const sb = boardClient();

  root.innerHTML = `
    <div class="board-grid">
      <form class="board-form" id="boardForm">
        <label><span>${t("board.name")}</span><input id="boardName" maxlength="40" required></label>
        <label><span>${t("board.contact")}</span><input id="boardContact" maxlength="60" placeholder="${t("board.contactPh")}"></label>
        <label><span>${t("board.content")}</span><textarea id="boardContent" rows="4" maxlength="500" required></textarea></label>
        <input type="text" id="boardHp" class="board-hp" tabindex="-1" autocomplete="off" aria-hidden="true">
        <p class="board-msg" id="boardMsg"></p>
        <button class="btn" type="submit">${t("board.submit")}</button>
      </form>
      <div class="board-list" id="boardList">
        <p class="board-empty">${t("board.loading")}</p>
      </div>
    </div>`;

  if (!sb) {
    document.getElementById("boardList").innerHTML =
      `<p class="board-empty">${t("board.error")}</p>`;
    document.getElementById("boardForm").querySelector("button").disabled = true;
    return;
  }

  loadMessages(sb, document.getElementById("boardList"));

  document.getElementById("boardForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const msg = document.getElementById("boardMsg");
    const name = document.getElementById("boardName").value.trim();
    const contact = document.getElementById("boardContact").value.trim();
    const content = document.getElementById("boardContent").value.trim();
    const hp = document.getElementById("boardHp").value; // 蜜罐字段：机器人填了就静默丢弃
    msg.textContent = "";
    if (!name || !content) return;
    if (hp) return;
    const btn = e.target.querySelector("button");
    btn.disabled = true;
    const { error } = await sb
      .from("messages")
      .insert({ name, contact: contact || null, content });
    btn.disabled = false;
    if (error) {
      msg.textContent = t("board.fail");
      return;
    }
    document.getElementById("boardName").value = "";
    document.getElementById("boardContact").value = "";
    document.getElementById("boardContent").value = "";
    msg.textContent = t("board.ok");
    loadMessages(sb, document.getElementById("boardList"));
  });
}

document.addEventListener("DOMContentLoaded", renderBoard);
// 语言切换时重渲染留言板
document.addEventListener("langChanged", renderBoard);
