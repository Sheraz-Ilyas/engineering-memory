import { randomUUID } from "crypto";
import { DiscordMessage } from "@engineering-memory/shared";
import { KnowledgeChunk } from "./types";

export class ChunkBuilder {
  build(messages: DiscordMessage[]): KnowledgeChunk {
    if (messages.length === 0) {
      throw new Error("Cannot build a chunk from an empty message array.");
    }

    return {
      id: randomUUID(),

      source: "discord",
      sourceId: messages[0].discordMessageId,

      channelId: messages[0].channelId,
      channelName: messages[0].channelName,
      threadId: messages[0].threadId,

      authorNames: [...new Set(messages.map((m) => m.authorName))],

      messageIds: messages.map((m) => m.discordMessageId),

      content: messages
        .map((m) => `${m.authorName}: ${m.content}`)
        .join("\n"),

      createdAt: new Date(),
    };
  }
}