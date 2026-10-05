import { ToolRegistry } from "./registry";

import type { McpTool } from "./types";

export class McpServer {
  constructor(
    private readonly registry =
      new ToolRegistry(),
  ) {}

  register(tool: McpTool) {
    this.registry.register(tool);
  }

  async call(
    toolName: string,
    input: unknown,
  ) {
    const tool =
      this.registry.get(toolName);

    if (!tool) {
      throw new Error(
        `Tool '${toolName}' not found.`,
      );
    }

    return tool.execute(input);
  }

  discoverTools() {
    return this.registry.list();
  }
}