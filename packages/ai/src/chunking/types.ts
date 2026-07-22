export interface KnowledgeChunk {
  id: string;

  content: string;

  source: "discord";

  sourceId: string;

  channelId: string;

  channelName: string;

  threadId?: string;

  messageIds: string[];

  authorNames: string[];

  createdAt: Date;
}