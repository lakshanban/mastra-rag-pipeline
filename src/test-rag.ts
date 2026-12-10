
import dotenv from "dotenv";
import { askQuestion } from "./services/rag.service.js";

dotenv.config();

async function main() {
  try {
    const question =
      "How does MongoDB improve query performance?";

    console.log("\nUser question:");
    console.log(question);

    const result = await askQuestion({
      question,
      topK: 3,
    });

    console.log("\nAI Answer:");
    console.log("-------------------------");
    console.log(result.answer);

    console.log("\nRetrieved Sources:");
    console.log("-------------------------");

    result.sources.forEach((source, index) => {
      console.log(`\nSource ${index + 1}`);
      console.log("File:", source.source);
      console.log("Chunk:", source.chunkIndex);
      console.log("Score:", source.score);
    });
  } catch (error) {
    console.error("RAG test failed:", error);
    process.exit(1);
  }
}

main();
