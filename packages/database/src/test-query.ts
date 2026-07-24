import { prisma } from "@engineering-memory/database";

const allMessages =
  await prisma.discordMessage.findMany({
    where: {
      content: {
        contains: "muddy",
        mode: "insensitive",
      },
    },
  });

console.log(allMessages);

await prisma.$disconnect();