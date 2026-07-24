import "dotenv/config";

import { RagService } from "./rag/rag.service";

const ragService = new RagService();

const question =
  "Whom should I reach out to for the Confluence documentation for Discord?";

console.log(`Question: ${question}`);

const result =
  await ragService.answer(question);

console.log("\nAnswer:");
console.log(result.answer);

console.log("\nSources:");
console.log(
  result.sources.map(
    (source) => source.sourceId,
  ),
);