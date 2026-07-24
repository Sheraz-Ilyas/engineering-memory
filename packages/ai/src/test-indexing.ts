import "dotenv/config";

import { DiscordIndexerService } from "./ingestion/discord-indexer.service";

console.log("Starting indexing...");

const indexer = new DiscordIndexerService();

await indexer.indexMessages();

console.log("✅ Indexing completed.");