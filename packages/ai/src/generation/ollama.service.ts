export class OllamaService {
  private readonly baseUrl =
    process.env.OLLAMA_URL ??
    "http://localhost:11434";

  private readonly model =
    process.env.OLLAMA_MODEL ??
    "qwen3:8b";

  async raw(
    prompt: string,
  ): Promise<string> {
    const url = `${this.baseUrl}/api/generate`;

    console.log(`Calling Ollama: ${url}`);
    console.log(`Using model: ${this.model}`);

    const response = await fetch(url, {
      method: "POST",

      headers: {
        "Content-Type":
          "application/json",
      },

      body: JSON.stringify({
        model: this.model,

        prompt,

        stream: false,

        options: {
          temperature: 0.2,
        },
      }),
    });

    const responseText =
      await response.text();

    if (!response.ok) {
      throw new Error(
        `Ollama request failed: ${response.status} ${response.statusText}\n${responseText}`,
      );
    }

    const data = JSON.parse(
      responseText,
    ) as {
      response: string;
    };

    return data.response;
  }

  async generate(
    question: string,
    context: string,
  ): Promise<string> {
    return this.raw(
      this.buildPrompt(
        question,
        context,
      ),
    );
  }

  private buildPrompt(
    question: string,
    context: string,
  ): string {
    return `
You are an engineering knowledge assistant.

Answer the user's question using ONLY the conversation context below.

Rules:
- Do not invent information.
- If the answer is not present in the context, say that you could not find a reliable answer.
- Prefer specific people, messages, and facts from the context.
- Keep the answer concise.
- Mention uncertainty when the conversation is unclear.

Conversation context:
---------------------
${context}
---------------------

User question:
${question}

Answer:
`.trim();
  }
}