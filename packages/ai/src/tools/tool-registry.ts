import type { Tool } from "./tool";

export class ToolRegistry {
  private readonly tools: Tool[] = [];

  register(tool: Tool) {
    this.tools.push(tool);
  }

  getTools() {
    return this.tools;
  }

  getTool(name: string) {
    return this.tools.find(
      (tool) => tool.name === name,
    );
  }
}