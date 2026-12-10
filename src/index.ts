import dotenv from "dotenv";
import { initializeVectorStore } from "./services/vector-store.js";

dotenv.config();

async function main() {
    try {
        console.log("Starting RAG pipeline...");
        await initializeVectorStore();
        console.log("RAG pipeline started successfully");
    } catch (error) {
        console.error("Error starting RAG pipeline:", error);
        process.exit(1);
    }
}

main().catch(console.error);
