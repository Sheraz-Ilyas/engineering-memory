import { prisma } from "@engineering-memory/database";

import type { RetrievalCandidate } from "./types";

export class KeywordSearchService {
  async search(
    query: string,
    limit = 5,
  ): Promise<RetrievalCandidate[]> {
    const messages =
      await prisma.discordMessage.findMany({
        where: {
          OR: [
            {
              content: {
                contains: query,
                mode: "insensitive",
              },
            },
            {
              authorName: {
                contains: query,
                mode: "insensitive",
              },
            },
            {
              channelName: {
                contains: query,
                mode: "insensitive",
              },
            },
          ],
        },

        take: limit,

        orderBy: {
          createdAt: "desc",
        },
      });

    return messages.map(
      (message, index) => ({
        discordMessageId:
          message.discordMessageId,

        sourceId: message.sourceId,

        channelId: message.channelId,

        channelName:
          message.channelName,

        threadId: message.threadId,

        replyToMessageId:
          message.replyToMessageId,

        authorName:
          message.authorName,

        content: message.content,

        createdAt:
          message.createdAt,

        /**
         * Fake score.
         * RRF only cares about ordering.
         */
        score:
          1 / (60 + index + 1),
      }),
    );
  }
}