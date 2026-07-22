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
  if (message.author.bot) return;

  try {
    const channelName =
      "name" in message.channel
        ? message.channel.name
        : "unknown";

    await saveMessage({
      id: message.id,
      channelId: message.channelId,
      channelName,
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