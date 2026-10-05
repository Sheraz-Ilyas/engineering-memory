import { prisma } from "@engineering-memory/database";

import { EmbeddingService } from "../embeddings/embedding.service";
import { QdrantService } from "../vector/qdrant.service";

export class DiscordIndexerService {
  private readonly embeddingService = new EmbeddingService();

  private readonly qdrantService = new QdrantService();

  async indexMessages() {
    const messages = await prisma.discordMessage.findMany({
      orderBy: {
        createdAt: "asc",
      },
    });

    if (messages.length === 0) {
      console.log("No messages found.");
      return;
    }

    console.log(`Found ${messages.length} messages.`);

    let collectionEnsured = false;

    for (const message of messages) {
      console.log(
        `\nProcessing message: ${message.discordMessageId}`,
      );

      console.log("Generating embedding...");

      const embedding =
        await this.embeddingService.generate(
          message.content,
        );
        
      if (!embedding) {
         console.warn(
        `⚠️ Skipping message ${message.discordMessageId}: embedding generation returned no result.`,
      );

      continue;
    }

      console.log(
        `Embedding generated. Dimensions: ${embedding.length}`,
      );

      if (!collectionEnsured) {
        console.log("Ensuring Qdrant collection...");

        await this.qdrantService.ensureCollection(
          embedding.length,
        );

        collectionEnsured = true;
      }

      console.log("Upserting vector into Qdrant...");

      await this.qdrantService.upsert(
        message.discordMessageId,
        embedding,
        {
          discordMessageId: message.discordMessageId,

          sourceId: message.sourceId,

          channelId: message.channelId,
          channelName: message.channelName,

          threadId: message.threadId,
          replyToMessageId: message.replyToMessageId,

          authorName: message.authorName,
          content: message.content,

          createdAt: message.createdAt.toISOString(),
        },
      );

      console.log(
        `✅ Indexed: ${message.discordMessageId}`,
      );
    }
  }
}