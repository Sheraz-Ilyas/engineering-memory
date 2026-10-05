export interface ToolParameter {
  name: string;

  type: "string" | "number" | "boolean";

  description: string;

  required: boolean;
}

export interface McpTool {
  name: string;

  description: string;

  parameters: ToolParameter[];

  execute(
    input: unknown,
  ): Promise<unknown>;
}