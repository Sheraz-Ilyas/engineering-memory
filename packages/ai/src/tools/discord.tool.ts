import type {
  McpTool,
  ToolParameter,
} from "../mcp/types";

export class DiscordTool
  implements McpTool
{
  readonly name =
    "discord_search";

  readonly description =
    "Search engineering Discord conversations.";

  readonly parameters: ToolParameter[] = [
    {
      name: "query",

      type: "string",

      description:
        "Question to search.",

      required: true,
    },
  ];

  async execute(
    input: unknown,
  ) {
    console.log(
      "Discord search",
      input,
    );

    return {
      success: true,
    };
  }
}