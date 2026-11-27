export const helloSteps = [
  "用已开通登录态调用 whoami，确认登录和资料状态。",
  "用 create_experience 创建自己命名的空白守候作品。",
  "用 get_experience 读取当前作品摘要，再用 update_experience 提交带摘要的守候指令。",
  "在 Console 自行测试，再读 get_test_evidence 和 get_publish_readiness。",
  "检查通过后，用 publish_to_self 只给自己发布；必要时用 create_self_install_link 读取摘要。",
] as const;

console.log(helloSteps.join("\n"));
