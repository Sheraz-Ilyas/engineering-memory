import { RagService } from "../rag/rag.service";

import type { Tool } from "./tool";

export class DiscordSearchTool
  implements Tool
{
  readonly name =
    "discord_search";

  readonly description =
    "Search engineering Discord conversations.";

  private readonly ragService =
    new RagService();

  async execute(
    question: string,
  ): Promise<string> {
    const result =
      await this.ragService.answer(
        question,
      );

    return result.answer;
  }
}