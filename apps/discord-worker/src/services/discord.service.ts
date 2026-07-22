import { prisma } from "@engineering-memory/database";

export async function saveMessage(message: {
  id: string;
  channelId: string;
  channelName: string;
  authorId: string;
  authorName: string;
  content: string;
  createdAt: Date;
}) {
  await prisma.discordMessage.create({
    data: {
      discordMessageId: message.id,

      source: {
        connectOrCreate: {
          where: { id: "discord-default" },
          create: {
            id: "discord-default",
            type: "discord",
            name: "Discord",
          },
        },
      },

      channelId: message.channelId,
      channelName: message.channelName,

      authorId: message.authorId,
      authorName: message.authorName,

      content: message.content,

      createdAt: message.createdAt,
    },
  });
}