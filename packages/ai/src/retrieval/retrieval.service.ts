import { ContextService } from "../context/context.service";
import { EmbeddingService } from "../embeddings/embedding.service";
import { QdrantService } from "../vector/qdrant.service";

export class RetrievalService {
  private readonly embeddingService =
    new EmbeddingService();

  private readonly qdrantService =
    new QdrantService();

  private readonly contextService =
    new ContextService();

  async search(
    query: string,
    limit = 5,
  ) {
    const queryEmbedding =
      await this.embeddingService.generate(query);

    if (!queryEmbedding) {
      throw new Error(
        "Failed to generate query embedding.",
      );
    }

    const results =
      await this.qdrantService.search(
        queryEmbedding,
        limit,
      );

    const contexts = [];

    for (const result of results) {
      const payload =
        result.payload as {
          sourceId: string;
          channelId: string;
          channelName: string;
          threadId: string | null;
          replyToMessageId: string | null;
          authorName: string;
          content: string;
          createdAt: string;
        };

      const messages =
        await this.contextService
          .getConversationContext(payload);

      contexts.push({
        score: result.score,
        sourceId: payload.sourceId,
        messages,
      });
    }

    return contexts;
  }
}