import "dotenv/config";

import { RetrievalService } from "./retrieval/retrieval.service";

const retrievalService =
  new RetrievalService();

const query =
  "Whom to reach out for confluence discord?";

console.log(
  `Searching for: "${query}"`,
);

const results =
  await retrievalService.search(
    query,
    5,
  );

console.log(
  `\nFound ${results.length} relevant results:\n`,
);

for (const result of results) {
  console.log(
    `\nSimilarity score: ${result.score}`,
  );

  console.log(
    `Matched message ID: ${result.sourceId}`,
  );

  console.log(
    `Context messages: ${result.messages.length}`,
  );

  console.log(
    "Conversation context:",
  );

  for (const message of result.messages) {
    console.log(
      `[${message.authorName}] ${message.content}`,
    );
  }
}