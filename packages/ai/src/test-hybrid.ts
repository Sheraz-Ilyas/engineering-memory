import { HybridSearchService } from "./retrieval/hybrid-search.service";

async function main() {
  const search =
    new HybridSearchService();

  const results =
    await search.search(
      "discord documentation",
    );

  console.log(results);
}

main();