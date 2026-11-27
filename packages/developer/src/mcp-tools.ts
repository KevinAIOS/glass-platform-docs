import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import { AiosClient } from "./client.js";
import { AiosError } from "./errors.js";
import { sanitizeForLog } from "./sanitize.js";

const VERSION = "0.1.0";

let client: AiosClient | null = null;

function getClient(): AiosClient {
  if (!client) client = AiosClient.fromEnv();
  return client;
}

function ok(data: unknown) {
  return {
    content: [{ type: "text" as const, text: JSON.stringify(sanitizeForLog(data), null, 2) }],
  };
}

function fail(e: unknown) {
  const message =
    e instanceof AiosError || e instanceof Error ? e.message : "调用失败";
  const extra =
    e instanceof AiosError && "status" in e
      ? { status: (e as { status?: number }).status, code: (e as { code?: string }).code }
      : {};
  return {
    isError: true,
    content: [{ type: "text" as const, text: JSON.stringify({ error: message, ...extra }) }],
  };
}

export const server = new McpServer(
  { name: "@aios-glass/developer", version: VERSION },
  { capabilities: { tools: {} } },
);

server.registerTool(
  "whoami",
  {
    title: "确认身份",
    description:
      "确认当前是开发者本人、资料已开通。复用已有 Console 登录态，调用 GET /api/v1/phone/auth/me 与 GET /api/v1/console/profile。不回传手机号。无参数。",
  },
  async () => {
    try {
      return ok(await getClient().whoami());
    } catch (e) {
      return fail(e);
    }
  },
);

server.registerTool(
  "create_experience",
  {
    title: "新建空白守候类 Experience",
    description:
      "新建空白守候类 Experience。只需要名称（如 Hello）。固定 kind=experience、creation_mode=blank、experience_mode=guardian。读回 creation_mode 可能为空，不影响后续发布。",
    inputSchema: {
      name: z.string().describe("作品名称，例如 Hello"),
    },
  },
  async ({ name }) => {
    try {
      return ok(await getClient().createExperience({ name }));
    } catch (e) {
      return fail(e);
    }
  },
);

server.registerTool(
  "get_experience",
  {
    title: "读取作品",
    description: "读取作品（含 digest、指令、模式）。对应 GET /api/v1/platform/studio/projects/{id}。",
    inputSchema: {
      project_id: z.string().describe("作品 id，例如 project_…"),
    },
  },
  async ({ project_id }) => {
    try {
      return ok(await getClient().getExperience(project_id));
    } catch (e) {
      return fail(e);
    }
  },
);

server.registerTool(
  "update_experience",
  {
    title: "写入指令与展示字段",
    description:
      "写指令与发布检查所需展示字段。须带 expected_digest（乐观锁，先 get_experience）。会拒绝调用摄像头／麦克风／位置／Memory 的指令，以及把提醒策略改成「启动就说话」。指令请使用开发者自己的守候指令全文（只在被叫醒且有话要说时打招呼，不要在启动时开口）。body 为 { expected_digest, fields }。",
    inputSchema: {
      project_id: z.string().describe("作品 id"),
      expected_digest: z.string().describe("乐观锁，来自 get_experience 的 digest"),
      instructions: z.string().optional().describe("完整指令文本"),
      name: z.string().optional(),
      description: z.string().optional(),
      full_description: z.string().optional(),
      categories: z.array(z.string()).optional(),
    },
  },
  async (args) => {
    try {
      const fields: Record<string, unknown> = {};
      if (args.instructions !== undefined) fields.instructions = args.instructions;
      if (args.name !== undefined) fields.name = args.name;
      if (args.description !== undefined) fields.description = args.description;
      if (args.full_description !== undefined) fields.full_description = args.full_description;
      if (args.categories !== undefined) fields.categories = args.categories;
      return ok(
        await getClient().updateExperience(args.project_id, {
          expected_digest: args.expected_digest,
          fields,
        }),
      );
    } catch (e) {
      return fail(e);
    }
  },
);

server.registerTool(
  "get_test_evidence",
  {
    title: "读取测试证据",
    description:
      "读取发布检查用的测试证据。GET /api/v1/console/works/{id}/test-evidence。pass 与 runs_done、last_run_at 可能不一致，以 pass 与发布检查「成功测试」为准。未被叫醒时不说话不算失败。首版不代跑虚拟眼镜。",
    inputSchema: {
      project_id: z.string().describe("作品 id"),
    },
  },
  async ({ project_id }) => {
    try {
      return ok(await getClient().getTestEvidence(project_id));
    } catch (e) {
      return fail(e);
    }
  },
);

server.registerTool(
  "get_publish_readiness",
  {
    title: "发布前检查",
    description:
      "发布前检查。GET /api/v1/platform/studio/projects/{id}/publish-readiness?version=&release_notes=。查询参数以已验收 Console 快照为准。",
    inputSchema: {
      project_id: z.string().describe("作品 id"),
      version: z.string().describe("版本号，例如 0.1.0"),
      release_notes: z.string().optional().describe("发布说明，可空"),
    },
  },
  async ({ project_id, version, release_notes }) => {
    try {
      return ok(await getClient().getPublishReadiness(project_id, { version, release_notes }));
    } catch (e) {
      return fail(e);
    }
  },
);

server.registerTool(
  "publish_to_self",
  {
    title: "发布到只给自己",
    description:
      "发布到只给自己。POST /api/v1/console/works/{id}/releases，channel 固定为 self。必须拒绝 store 与 cohort。第一版不上商店。",
    inputSchema: {
      project_id: z.string().describe("作品 id"),
      version: z.string().describe("版本号，例如 0.1.0"),
      release_notes: z.string().optional().describe("发布说明，可空"),
    },
  },
  async ({ project_id, version, release_notes }) => {
    try {
      return ok(await getClient().publishToSelf(project_id, { version, release_notes }));
    } catch (e) {
      return fail(e);
    }
  },
);

server.registerTool(
  "create_self_install_link",
  {
    title: "生成自用安装链接",
    description:
      "生成自用安装链接（约 10 分钟有效）。POST /api/v1/console/works/{id}/install-links，channel 固定 self。首版不调兑换、不真机安装。工具回传摘要；完整兑换 url 请由开发者本地自行保管，不要写入文档或聊天。",
    inputSchema: {
      project_id: z.string().describe("作品 id"),
    },
  },
  async ({ project_id }) => {
    try {
      // 默认摘要，不含 url / token，避免写入对话日志。开发者若需要原值，用 SDK 并传入 raw: true，且不要把原值写进文档。
      const res = await getClient().createSelfInstallLink(project_id);
      return ok({
        ...res,
        note: "已生成自用安装链接。此处不返回兑换 url 或 token。需要原值时用 SDK createSelfInstallLink(id, { raw: true })，不要写入文档或回执。首版不兑换、不真机。",
      });
    } catch (e) {
      return fail(e);
    }
  },
);

