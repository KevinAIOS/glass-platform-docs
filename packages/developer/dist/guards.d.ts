/** 发布通道与守候类指令的本地守卫。官方样例 INSTRUCTION.txt 必须能通过。 */
import { type ExperienceUpdateFields, type ShipChannel } from "./types.js";
/**
 * 拒绝「调用摄像头／麦克风／位置／Memory」的指令，以及把提醒策略改成「启动就说话」。
 * 带「不要／禁止」等否定的句子（如官方样例）可以通过。
 */
export declare function assertInstructionsAllowed(instructions: string): void;
/** 工具必须锁定 channel=self，拒绝 store / cohort。未传则视为 self。 */
export declare function assertSelfChannel(channel: unknown): asserts channel is "self" | undefined;
export declare function assertAllowedFields(fields: ExperienceUpdateFields): void;
export declare function lockedSelf(): ShipChannel;
//# sourceMappingURL=guards.d.ts.map