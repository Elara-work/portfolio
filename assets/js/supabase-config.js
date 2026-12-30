/* ============================================
   Supabase 配置（用户账号 + 云端订单）
   ────────────────────────────────────────────
   使用方法：
   1. 到 supabase.com 建免费项目
   2. SQL Editor 运行项目 README 里的建表 SQL（含行级权限）
   3. Project Settings → API 页面，把下面两个值替换：
      - Project URL
      - anon public key（anon 是公开密钥，可放前端；
        数据安全由行级权限 RLS 保证，不是靠这个 key 保密）
   两个值都填好且非空，账号系统即自动启用。
   ============================================ */

const SUPABASE_URL = "https://dlptgcfvdkoyxykupocr.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_XoSWmM6OpdqcGHK1HPrNrQ_Op9nmccF";

const SUPABASE_READY = Boolean(SUPABASE_URL && SUPABASE_ANON_KEY);

// 管理员邮箱（可在订单管理页 admin.html 查看全站订单）
// 必须与 Supabase 里 get_all_orders 函数中的邮箱一致
const ADMIN_EMAIL = "elarazxt@gmail.com";
