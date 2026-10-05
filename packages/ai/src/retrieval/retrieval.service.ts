import { ContextService } from "../context/context.service";
import { HybridSearchService } from "./hybrid-search.service";

export class RetrievalService {
  private readonly hybridSearchService =
    new HybridSearchService();

  private readonly contextService =
    new ContextService();

  async search(
    query: string,
    limit = 5,
  ) {
    const candidates =
      await this.hybridSearchService.search(
        query,
        limit,
      );

    const contexts: {
      score: number;

      sourceId: string;

      channelId: string;
      channelName: string;

      threadId: string | null;

      summary: string;

      messages: Awaited<
        ReturnType<
          ContextService["getConversationContext"]
        >
      >;
    }[] = [];

    const seen =
      new Set<string>();

    for (const candidate of candidates) {
      const messages =
        await this.contextService.getConversationContext(
          candidate,
        );

      if (messages.length === 0) {
        continue;
      }

      const conversationKey =
        candidate.threadId ??
        candidate.discordMessageId;

      if (
        seen.has(
          conversationKey,
        )
      ) {
        continue;
      }

      seen.add(
        conversationKey,
      );

      contexts.push({
        score: candidate.score,

        sourceId:
          candidate.sourceId,

        channelId:
          candidate.channelId,

        channelName:
          candidate.channelName,

        threadId:
          candidate.threadId,

        summary: "",

        messages,
      });
    }

    return contexts;
  }
}