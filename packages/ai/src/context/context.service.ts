import { prisma } from "@engineering-memory/database";

type RetrievedMessage = {
    discordMessageId: string;

    sourceId: string;

    threadId: string | null;
};

export class ContextService {
  async getConversationContext(
    message: RetrievedMessage,
  ) {
    const matchedMessage =
      await prisma.discordMessage.findUnique({
    where: {
        discordMessageId:
            message.discordMessageId,
    },
});

    if (!matchedMessage) {
      return [];
    }

    /**
     * THREAD
     *
     * Load the complete thread.
     */
    if (matchedMessage.threadId) {
      return prisma.discordMessage.findMany({
        where: {
          OR: [
            {
              discordMessageId:
                matchedMessage.threadId,
            },
            {
              threadId:
                matchedMessage.threadId,
            },
          ],
        },
        orderBy: {
          createdAt: "asc",
        },
      });
    }

    /**
     * NON THREAD
     *
     * Load nearby conversation.
     */

    const channelMessages =
      await prisma.discordMessage.findMany({
        where: {
          channelId:
            matchedMessage.channelId,
        },
        orderBy: {
          createdAt: "asc",
        },
      });

    const index =
      channelMessages.findIndex(
        (message) =>
          message.discordMessageId ===
          matchedMessage.discordMessageId,
      );

    if (index === -1) {
      return [matchedMessage];
    }

    const START = Math.max(
      0,
      index - 3,
    );

    const END = Math.min(
      channelMessages.length,
      index + 4,
    );

    return channelMessages.slice(
      START,
      END,
    );
  }
}