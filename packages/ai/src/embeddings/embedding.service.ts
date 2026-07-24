import ollama from "ollama";

const EMBEDDING_MODEL = "nomic-embed-text";

export class EmbeddingService {
  async generate(text: string): Promise<number[]> {
    const response = await ollama.embed({
      model: EMBEDDING_MODEL,
      input: text,
    });

    return response.embeddings[0];
  }
}