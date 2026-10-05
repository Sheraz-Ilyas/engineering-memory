import { EmbeddingService } from "../embeddings/embedding.service";
import { KeywordSearchService } from "./keyword-search.service";
import { QdrantService } from "../vector/qdrant.service";
import { RrfService } from "./rrf.service";

import type { RetrievalCandidate } from "./types";

export class HybridSearchService {
  private readonly embeddingService =
    new EmbeddingService();

  private readonly qdrantService =
    new QdrantService();

  private readonly keywordSearchService =
    new KeywordSearchService();

  private readonly rrfService =
    new RrfService();

  async search(
    query: string,
    limit = 5,
  ): Promise<RetrievalCandidate[]> {
    const embedding =
      await this.embeddingService.generate(
        query,
      );

    if (!embedding) {
      throw new Error(
        "Failed to generate embedding.",
      );
    }

    const [
      vectorResults,
      keywordResults,
    ] = await Promise.all([
      this.qdrantService.search(
        embedding,
        limit,
      ),
      this.keywordSearchService.search(
        query,
        limit,
      ),
    ]);

    const vectorCandidates: RetrievalCandidate[] =
  vectorResults.map((result) => {
    const payload = result.payload as {
      discordMessageId: string;
      sourceId: string;

      channelId: string;
      channelName: string;

      threadId: string | null;
      replyToMessageId: string | null;

      authorName: string;
      content: string;

      createdAt: string;
    };

    return {
      discordMessageId:
        payload.discordMessageId,

      sourceId:
        payload.sourceId,

      channelId:
        payload.channelId,

      channelName:
        payload.channelName,

      threadId:
        payload.threadId ?? null,

      replyToMessageId:
        payload.replyToMessageId ?? null,

      authorName:
        payload.authorName,

      content:
        payload.content,

      createdAt:
        new Date(payload.createdAt),

      score:
        result.score,
    };
  });

    return this.rrfService.merge(
      vectorCandidates,
      keywordResults,
    );
  }
}