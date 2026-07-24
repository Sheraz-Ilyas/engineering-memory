import { prisma } from "@engineering-memory/database";

type RetrievedMessage = {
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
            message.sourceId,
        },
      });

    if (!matchedMessage) {
      return [];
    }

    const conversationId =
      matchedMessage.threadId ??
      matchedMessage.discordMessageId;

    const messages =
      await prisma.discordMessage.findMany({
        where: {
          OR: [
            // The matched message itself
            {
              discordMessageId:
                matchedMessage.discordMessageId,
            },

            // All messages belonging to the same thread
            {
              threadId: conversationId,
            },

            // Messages explicitly replying to the matched message
            {
              replyToMessageId:
                matchedMessage.discordMessageId,
            },

            // The message this matched message explicitly replies to
            ...(matchedMessage.replyToMessageId
              ? [
                  {
                    discordMessageId:
                      matchedMessage.replyToMessageId,
                  },
                ]
              : []),
          ],
        },
        orderBy: {
          createdAt: "asc",
        },
      });

    return messages;
  }
}