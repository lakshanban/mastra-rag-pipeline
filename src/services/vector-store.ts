import { QdrantVector } from "@mastra/qdrant";
import dotenv from "dotenv";

dotenv.config();

const QDRANT_URL = process.env.QDRANT_URL;
const QDRANT_API_KEY = process.env.QDRANT_API_KEY;

if (!QDRANT_URL) {
    throw new Error("QDRANT_URL is not set");
}

export const COLLECTION_NAME = "documents";

export const vectorStore = new QdrantVector({
    id: "mastra-qdrant",
    url: QDRANT_URL,
    ...(QDRANT_API_KEY ? { apiKey: QDRANT_API_KEY } : {}),
});

export async function initializeVectorStore() {
    console.log("Connecting to Qdrant...");

    const collections = await vectorStore.listIndexes();

    if (collections.includes(COLLECTION_NAME)) {
        console.log(`Collection "${COLLECTION_NAME}" already exists`);
        return;
    }

    console.log(`Creating collection "${COLLECTION_NAME}"...`);

    await vectorStore.createIndex({
        indexName: COLLECTION_NAME,
        dimension: 768,
        metric: "cosine",
    });

    console.log(`Collection "${COLLECTION_NAME}" created successfully`);
}