export interface RetrievalCandidate {
  discordMessageId: string;

  sourceId: string;

  channelId: string;
  channelName: string;

  threadId: string | null;
  replyToMessageId: string | null;

  authorName: string;
  content: string;

  createdAt: Date;

  score: number;
}