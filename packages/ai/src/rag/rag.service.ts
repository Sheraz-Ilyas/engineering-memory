import { OllamaService } from "../generation/ollama.service";
import { RetrievalService } from "../retrieval/retrieval.service";

export interface RagSource {
  score: number;

  sourceId: string;

  channelId: string;
  channelName: string;
  threadId: string | null;

  messages: {
    discordMessageId: string;
    authorName: string;
    content: string;
    createdAt: Date;
  }[];
}

export interface RagAnswer {
  answer: string;
  confidence: "high" | "medium" | "low";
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
          "I couldn't find any relevant information in the engineering conversations to answer this question.",
        confidence: "low",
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

      confidence:
        this.calculateConfidence(
          results,
        ),

      sources: results.map(
        (result) => ({
          score: result.score,

          sourceId:
            result.sourceId,

          channelId:
            result.channelId,

          channelName:
            result.channelName,

          threadId:
            result.threadId,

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

  private calculateConfidence(
    results: RagSource[],
  ): "high" | "medium" | "low" {
    const highestScore =
      results[0]?.score ?? 0;

    if (highestScore >= 0.9) {
      return "high";
    }

    if (highestScore >= 0.75) {
      return "medium";
    }

    return "low";
  }

  private buildContext(
    results: RagSource[],
  ): string {
    const instructions = `
    You are an Engineering Knowledge Assistant.

    Answer ONLY using the engineering conversations below.

    Rules:
    - Do not use outside knowledge.
    - If the answer cannot be determined from the conversations, say so.
    - Do not invent facts.
    - Mention disagreements if sources conflict.
    - Prefer the highest-confidence evidence.
    - Keep answers concise and technical.
`   .trim();

    const sources =
      results
        .map(
          (
            result,
            index,
          ) => {
            const messages =
              result.messages
                .map(
                  (
                    message,
                  ) =>
                    `[${message.authorName}] ${message.content}`,
                )
                .join("\n");

            return `
SOURCE ${index + 1}
Relevance: ${(result.score * 100).toFixed(1)}%
Channel: #${result.channelName}
Thread: ${
              result.threadId ??
              "Root Conversation"
            }
Source ID: ${result.sourceId}

${messages}
            `.trim();
          },
        )
        .join(
          "\n\n==============================\n\n",
        );

    return `${instructions}\n\n${sources}`;
  }
}