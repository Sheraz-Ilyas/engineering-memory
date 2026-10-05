import { DiscordTool } from "../tools/discord.tool";
import { GithubTool } from "../tools/github.tool";
import { McpServer } from "./server";

export function createMcpServer() {
  const server =
    new McpServer();

  server.register(
    new DiscordTool(),
  );

  server.register(
    new GithubTool(),
  );

  return server;
}