// 数据源开关。
//   "local" —— 读同目录的 dishes.json，纯静态，不连任何服务器（默认，线上用的就是这个）
//   "cloud" —— 读 Supabase 里的 dishes 表
// 网页端两个都只读；写入方式见 README「三、加菜」。
window.APP_CONFIG = {
  DATA_SOURCE: "local",

  // Supabase 已停用：线上只走本地 dishes.json，不发任何外部请求。
  // 想重新启用云端，把下面两行的注释去掉，并把 DATA_SOURCE 改成 "cloud"。
  // SUPABASE_URL: "https://zawwbsqxwtkrwhcbxedl.supabase.co",
  // SUPABASE_ANON_KEY: "sb_publishable_6Hgys9ENsf8ZO90bQWsEng_uf0DuxZ2",
};
