import dotenv from "dotenv";
import { embed, embedMany } from "ai"; 
import { ModelRouterEmbeddingModel } from "@mastra/core/llm";

dotenv.config();

const EMBEDDING_DIMENSION = 768;

// Initialize the gemini embedding model
const embeddingModel = new ModelRouterEmbeddingModel(
    "google/gemini-embedding-001"
)

// Generate an embdding for a single text
export async function generateEmbedding(text: string): Promise<number[]> {
    if (!text.trim()) {
        throw new Error("Cannot generate embedding for empty text");
    }

    const result = await embed({
        model: embeddingModel,
        value: text,
        providerOptions: {
            google: {
                outputDimensionality: EMBEDDING_DIMENSION,
                taskType: "RETRIEVAL_DOCUMENT"
            }
        }
    })

    return result.embedding;
}

// Generate embeddings for multiple text chunks
export async function generateEmbeddings(texts: string[]): Promise<number[][]> {
    if (texts.length === 0) {
        return []
    }

    if (texts.some((text) => !text.trim())) {
        throw new Error("Cannot embed empty text")
    }

    const result = await embedMany({
        model: embeddingModel,
        values: texts,
        maxParallelCalls: 2,
        providerOptions: {
            google: {
                outputDimensionality: EMBEDDING_DIMENSION,
                taskType: "RETRIEVAL_DOCUMENT"
            }
        }
    })

    return result.embeddings
}
