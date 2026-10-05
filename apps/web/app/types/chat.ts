export interface ChatMessage {
  discordMessageId: string;
  authorName: string;
  content: string;
  createdAt: string;
}

export interface ChatSource {
    score: number;
    sourceId: string;
    channelId: string;
    channelName: string;
    threadId: string | null;
    messages: ChatMessage[];
}

export interface ChatResponse {
  answer: string;
  confidence: "high" | "medium" | "low";
  sources: ChatSource[];
}