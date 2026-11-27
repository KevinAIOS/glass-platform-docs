import assert from "node:assert/strict";
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { InMemoryTransport } from "@modelcontextprotocol/sdk/inMemory.js";
import { assertAllowedFields, assertInstructionsAllowed, assertSelfChannel } from "./guards.js";
import { server } from "./mcp-tools.js";
import { sanitizeForLog, summarizeInstallLink } from "./sanitize.js";
assertSelfChannel("self");
for (const channel of ["store", "cohort", "other"]) {
    assert.throws(() => assertSelfChannel(channel));
}
assertInstructionsAllowed("只在被叫醒且有话要说时打招呼。不要在启动时开口。");
for (const instruction of ["调用摄像头", "使用麦克风", "读取位置", "访问 Memory", "启动就说话"]) {
    assert.throws(() => assertInstructionsAllowed(instruction));
}
assertAllowedFields({ name: "离线自检" });
const disallowedFields = { name: "离线自检", permission: false };
assert.throws(() => assertAllowedFields(disallowedFields));
const sensitiveFields = { url: Symbol("离线标记"), token: Symbol("离线标记") };
const summary = summarizeInstallLink(sensitiveFields);
assert.equal(summary.url_present, true);
assert.equal(summary.token_present, true);
assert.ok(!("url" in summary) && !("token" in summary));
assert.deepEqual(sanitizeForLog({ nested: sensitiveFields }), {
    nested: { url_present: true, url_redacted: true, token_present: true, token_redacted: true },
});
const [clientTransport, serverTransport] = InMemoryTransport.createLinkedPair();
const inspector = new Client({ name: "offline-smoke", version: "0.1.0" });
try {
    await server.connect(serverTransport);
    await inspector.connect(clientTransport);
    const { tools, nextCursor } = await inspector.listTools();
    assert.equal(nextCursor, undefined);
    assert.deepEqual(tools.map(({ name }) => name).sort(), [
        "create_experience", "create_self_install_link", "get_experience", "get_publish_readiness",
        "get_test_evidence", "publish_to_self", "update_experience", "whoami",
    ]);
    console.log("离线自检通过：8 个 MCP 工具、通道与指令守卫、字段白名单和安装链接脱敏。");
}
finally {
    await inspector.close();
    await server.close();
}
//# sourceMappingURL=smoke.js.map