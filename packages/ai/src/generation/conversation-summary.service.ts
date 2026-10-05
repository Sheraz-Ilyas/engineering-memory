import { OllamaService } from "./ollama.service";

export class ConversationSummaryService {
  private readonly ollamaService =
    new OllamaService();

  async summarize(
    conversation: string,
  ): Promise<string> {
    const prompt = `
You are summarizing an engineering discussion.

Write ONE concise sentence describing:

- what was discussed
- the decision or conclusion (if any)

Do not include greetings.
Do not invent information.
Keep it under 30 words.

Conversation:

${conversation}
`.trim();

    return this.ollamaService.generate(
      "",
      prompt,
    );
  }
}