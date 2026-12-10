
import dotenv from "dotenv";

import { retrieveDocuments } from "./services/retrieval.service.js";

dotenv.config();

async function main() {
  try {
    const question =
      "How does MongoDB improve query performance?";

    console.log("\nUser question:");
    console.log(question);

    const results = await retrieveDocuments({
      query: question,
      topK: 3,
    });

    console.log("\nRetrieved documents:");

    results.forEach((result, index) => {
      console.log(`\nResult ${index + 1}`);
      console.log("-------------------------");
      console.log("Score:", result.score);
      console.log("Source:", result.source);
      console.log("Chunk:", result.chunkIndex);
      console.log("Content:", result.text);
    });

  } catch (error) {
    console.error("Retrieval failed:", error);
    process.exit(1);
  }
}

main();

