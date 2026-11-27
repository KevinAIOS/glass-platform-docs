#!/usr/bin/env node
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { server } from "./mcp-tools.js";
server.connect(new StdioServerTransport()).catch(() => {
    process.stderr.write("MCP 启动失败\n");
    process.exitCode = 1;
});
//# sourceMappingURL=mcp-server.js.map