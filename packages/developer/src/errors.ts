/** SDK / MCP 错误类型。消息里不得带 token、Authorization、手机号或验证码。 */

export class AiosError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "AiosError";
  }
}

/** 本地守卫拒绝（channel 非 self、指令违规等），尚未发到服务器。 */
export class AiosGuardError extends AiosError {
  readonly code: string;
  constructor(code: string, message: string) {
    super(message);
    this.name = "AiosGuardError";
    this.code = code;
  }
}

/** 缺少登录态或 session 文件读不到。 */
export class AiosAuthError extends AiosError {
  constructor(message: string) {
    super(message);
    this.name = "AiosAuthError";
  }
}

/** 已验证 API 返回的业务 / HTTP 错误。 */
export class AiosApiError extends AiosError {
  readonly status: number;
  readonly code: string;
  readonly path: string;
  constructor(status: number, code: string, message: string, path: string) {
    super(message);
    this.name = "AiosApiError";
    this.status = status;
    this.code = code;
    this.path = path;
  }
}
