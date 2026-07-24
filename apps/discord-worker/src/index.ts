import "dotenv/config";

import {
  Client,
  Events,
  GatewayIntentBits,
} from "discord.js";

import { saveMessage } from "./services/discord.service";

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
  ],
});

client.once(Events.ClientReady, (client) => {
  console.log(`✅ Logged in as ${client.user.tag}`);
});

client.on(Events.MessageCreate, async (message) => {
  if (message.author.bot || message.system) return;
  // Thread creation often fires MessageCreate with empty content before the real reply.
  if (!message.content.trim()) return;

  try {
    const channel = message.channel;
    const inThread = channel.isThread();

    // In a thread, channelId/name are the thread itself — use the parent channel instead.
    const channelId = inThread
      ? (channel.parentId ?? channel.id)
      : message.channelId;

    const channelName = inThread
      ? (channel.parent?.name ?? "unknown")
      : "name" in channel && channel.name
        ? channel.name
        : "unknown";

    await saveMessage({
      id: message.id,
      channelId,
      channelName,
      threadId: inThread ? channel.id : null,
      // Only set when the user clicks "Reply" in Discord — posting in a thread alone does not set this.
      replyToMessageId: message.reference?.messageId ?? null,
      authorId: message.author.id,
      authorName: message.author.username,
      content: message.content,
      createdAt: message.createdAt,
    });

    console.log("✅ Saved:", message.content);
  } catch (error) {
    console.error("❌ Failed to save message:", error);
  }
});

client.login(process.env.DISCORD_TOKEN);