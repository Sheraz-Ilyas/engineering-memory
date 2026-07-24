import { prisma, type Prisma } from "@engineering-memory/database";

export async function saveMessage(message: {
  id: string;
  channelId: string;
  channelName: string;
  threadId?: string | null;
  replyToMessageId?: string | null;
  authorId: string;
  authorName: string;
  content: string;
  createdAt: Date;
}) {
  const data: Prisma.DiscordMessageUncheckedCreateInput = {
    discordMessageId: message.id,
    sourceId: "discord",
    channelId: message.channelId,
    channelName: message.channelName,
    threadId: message.threadId ?? null,
    replyToMessageId: message.replyToMessageId ?? null,
    authorId: message.authorId,
    authorName: message.authorName,
    content: message.content,
    createdAt: message.createdAt,
  };

  await prisma.discordMessage.create({ data });
}
