import { QdrantClient } from "@qdrant/js-client-rest";
import { v5 as uuidv5 } from "uuid";

const COLLECTION_NAME = "engineering_memory";

const DISCORD_NAMESPACE =
  "6ba7b810-9dad-11d1-80b4-00c04fd430c8";

export class QdrantService {
  private readonly client: QdrantClient;

  constructor() {
    this.client = new QdrantClient({
      url:
        process.env.QDRANT_URL ??
        "http://localhost:6333",
      checkCompatibility: false,
    });
  }

  async ensureCollection(vectorSize: number) {
    const collections =
      await this.client.getCollections();

    const exists =
      collections.collections.some(
        (collection) =>
          collection.name === COLLECTION_NAME,
      );

    if (exists) {
      return;
    }

    await this.client.createCollection(
      COLLECTION_NAME,
      {
        vectors: {
          size: vectorSize,
          distance: "Cosine",
        },
      },
    );

    console.log(
      `Created Qdrant collection: ${COLLECTION_NAME}`,
    );
  }

  async upsert(
    id: string,
    vector: number[],
    payload: Record<string, unknown>,
  ) {
    const pointId = uuidv5(
      id,
      DISCORD_NAMESPACE,
    );

    await this.client.upsert(
      COLLECTION_NAME,
      {
        wait: true,
        points: [
          {
            id: pointId,
            vector,
            payload: {
              ...payload,
              originalId: id,
            },
          },
        ],
      },
    );
  }

  async search(
  vector: number[],
  limit = 5,
) {
  const results =
    await this.client.search(
      COLLECTION_NAME,
      {
        vector,
        limit,
        with_payload: true,
      },
    );

  return results;
}
}