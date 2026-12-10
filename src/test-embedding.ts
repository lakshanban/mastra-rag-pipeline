
import dotenv from "dotenv";
import { generateEmbedding, generateEmbeddings } from "./services/embedding.service.js";

dotenv.config();

async function testEmbedding() {
  try {
    console.log("Testing Gemini embeddings...\n");

    // Test 1: Single embedding
    const text =
      "MongoDB is a NoSQL database that stores data in documents.";

    const embedding = await generateEmbedding(text);

    console.log("Single embedding generated!");
    console.log("Vector dimensions:", embedding.length);
    console.log("First 5 values:", embedding.slice(0, 5));

    // Test 2: Multiple embeddings
    const documents = [
      "MongoDB is a document-oriented database.",
      "React is a JavaScript library for building user interfaces.",
      "Node.js is a JavaScript runtime environment.",
    ];

    const embeddings = await generateEmbeddings(documents);

    console.log("\nMultiple embeddings generated!");
    console.log("Number of embeddings:", embeddings.length);

    embeddings.forEach((vector, index) => {
      console.log(
        `Document ${index + 1}: ${vector.length} dimensions`
      );
    });

  } catch (error) {
    console.error("Embedding test failed:", error);
  }
}

testEmbedding();

