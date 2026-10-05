import type { McpTool, ToolParameter } from "../mcp/types";

export class GithubTool
  implements McpTool
{
  readonly name =
    "github_search";

  readonly description =
    "Search GitHub.";

  readonly parameters: ToolParameter[]  = [
    {
      name: "query",

      type: "string",

      description:
        "Search query.",

      required: true,
    },
  ];

  async execute(
    input: unknown,
  ) {
    console.log(
      "GitHub search",
      input,
    );

    return {
      success: true,
    };
  }
}