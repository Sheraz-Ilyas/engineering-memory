export interface DiscordMessage {

  id: string;

  discordMessageId: string;

  channelId: string;

  channelName: string;

  threadId?: string;

  authorId: string;

  authorName: string;

  content: string;

  createdAt: Date;

  messageUrl?: string;

}