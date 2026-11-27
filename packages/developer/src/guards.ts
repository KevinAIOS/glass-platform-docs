/** 发布通道与守候类指令的本地守卫。官方样例 INSTRUCTION.txt 必须能通过。 */

import { AiosGuardError } from "./errors.js";
import { ALLOWED_UPDATE_FIELDS, type ExperienceUpdateFields, type ShipChannel } from "./types.js";

const NEG = /不要|不许|禁止|请勿|不得|勿|别|不能|不应|不可|无需|不用|不使用|绝不|从不|千万不要|不允许/;

const CAPABILITIES: { name: string; re: RegExp }[] = [
  { name: "摄像头", re: /摄像头|相机|\bcamera\b|\bwebcam\b/i },
  { name: "麦克风", re: /麦克风|话筒|\bmicrophone\b/i },
  { name: "位置", re: /地理位置|定位|\bgps\b|\bgeolocation\b|位置/ },
  { name: "Memory", re: /\bMemory\b|记忆库/ },
];

const SPEAK_ON_START =
  /(启动|打开|开局|安装之后|安装后|测试开始|一启动|一开始|刚打开)[^。；;！!\n]{0,30}(说话|开口|打招呼|打一声招呼|打个招呼|问候|喊一|说一句)/;

function clauses(text: string): string[] {
  return text
    .split(/[。；;！!\n]/)
    .map((s) => s.trim())
    .filter(Boolean);
}

/**
 * 拒绝「调用摄像头／麦克风／位置／Memory」的指令，以及把提醒策略改成「启动就说话」。
 * 带「不要／禁止」等否定的句子（如官方样例）可以通过。
 */
export function assertInstructionsAllowed(instructions: string): void {
  for (const clause of clauses(instructions)) {
    for (const cap of CAPABILITIES) {
      if (cap.re.test(clause) && !NEG.test(clause)) {
        throw new AiosGuardError(
          "forbidden_capability",
          `指令不能调用${cap.name}。守候类 Hello 路径不使用摄像头、麦克风、位置或 Memory。`,
        );
      }
    }
    if (SPEAK_ON_START.test(clause) && !NEG.test(clause)) {
      throw new AiosGuardError(
        "speak_on_start",
        "不能把提醒策略改成「启动就说话」。守候类只在被叫醒、并且有话要说时才开口。",
      );
    }
  }
}

/** 工具必须锁定 channel=self，拒绝 store / cohort。未传则视为 self。 */
export function assertSelfChannel(channel: unknown): asserts channel is "self" | undefined {
  if (channel == null || channel === "" || channel === "self") return;
  const c = String(channel);
  if (c === "store" || c === "cohort") {
    throw new AiosGuardError("channel_forbidden", `第一版只能发到只给自己（channel=self），拒绝 ${c}。`);
  }
  throw new AiosGuardError("channel_forbidden", `第一版只能发到只给自己（channel=self），拒绝 ${c}。`);
}

export function assertAllowedFields(fields: ExperienceUpdateFields): void {
  const allowed = new Set<string>(ALLOWED_UPDATE_FIELDS);
  for (const key of Object.keys(fields)) {
    if (!allowed.has(key)) {
      throw new AiosGuardError(
        "field_forbidden",
        `updateExperience 只接受 ${ALLOWED_UPDATE_FIELDS.join("、")}，拒绝字段 ${key}。`,
      );
    }
  }
}

export function lockedSelf(): ShipChannel {
  return "self";
}
