import { OllamaService } from "../generation/ollama.service";
import { RetrievalService } from "../retrieval/retrieval.service";

export interface RagSource {
  score: number;
  sourceId: string;
  messages: {
    discordMessageId: string;
    authorName: string;
    content: string;
    createdAt: Date;
  }[];
}

export interface RagAnswer {
  answer: string;
  sources: RagSource[];
}

export class RagService {
  private readonly retrievalService =
    new RetrievalService();

  private readonly ollamaService =
    new OllamaService();

  async answer(
    question: string,
  ): Promise<RagAnswer> {
    const results =
      await this.retrievalService.search(
        question,
      );

    if (results.length === 0) {
      return {
        answer:
          "I could not find relevant information in the engineering conversations.",
        sources: [],
      };
    }

    const context =
      this.buildContext(results);

    const answer =
      await this.ollamaService.generate(
        question,
        context,
      );

    return {
      answer,
      sources: results.map(
        (result) => ({
          score: result.score,
          sourceId: result.sourceId,
          messages:
            result.messages.map(
              (message) => ({
                discordMessageId:
                  message.discordMessageId,
                authorName:
                  message.authorName,
                content:
                  message.content,
                createdAt:
                  message.createdAt,
              }),
            ),
        }),
      ),
    };
  }

  private buildContext(
    results: RagSource[],
  ): string {
    return results
      .map((result) => {
        return result.messages
          .map(
            (message) =>
              `[${message.authorName}] ${message.content}`,
          )
          .join("\n");
      })
      .join("\n\n");
  }
}