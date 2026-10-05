import { OllamaService } from "../generation/ollama.service";
import { createMcpServer } from "../mcp/create-server";

export class AgentService {
  private readonly llm =
    new OllamaService();

  private readonly server =
    createMcpServer();

  async decide(
    question: string,
  ): Promise<string> {
    const tools =
      this.server.discoverTools();

    const prompt = `
    You are an AI assistant capable of using tools.

    Available tools:

    ${JSON.stringify(tools, null, 2)}

    Instructions:
    - Decide whether one of the available tools should be used.
    - If a tool is needed, respond ONLY with valid JSON.
    - Do NOT wrap the JSON inside markdown.
    - Do NOT explain your decision.

    The JSON format MUST be:

    {
    "tool": "<tool_name>",
    "input": {
        "query": "<user query>"
    }
    }

    If no tool is required, answer the user's question normally.

    User Question:
    ${question}
    `.trim();

    return this.llm.raw(prompt);
  }
}