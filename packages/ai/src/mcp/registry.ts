import type { McpTool } from "./types";

export class ToolRegistry {
  private readonly tools =
    new Map<string, McpTool>();

  register(tool: McpTool) {
    this.tools.set(
      tool.name,
      tool,
    );
  }

  get(name: string) {
    return this.tools.get(name);
  }

  list() {
    return [...this.tools.values()].map(
      (tool) => ({
        name: tool.name,
        description:
          tool.description,
        parameters:
          tool.parameters,
      }),
    );
  }
}