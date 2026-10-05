import { McpServer } from "./mcp/server";
import { DiscordTool } from "./tools/discord.tool";
import { GithubTool } from "./tools/github.tool";

async function main() {
  const server =
    new McpServer();

  server.register(
    new DiscordTool(),
  );

  server.register(
    new GithubTool(),
  );    

  console.log(
    JSON.stringify(
      server.discoverTools(),
      null,
      2,
    ),
  );

  await server.call(
    "discord_search",
    {
      query: "login issue",
    },
  );
}

main();