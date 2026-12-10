import { generateEmbedding } from "./embedding.service.js";

import { vectorStore, COLLECTION_NAME } from "./vector-store.js";

interface RetrieveOptions {
    query: string,
    topK?: number,
    sourceName?: string,
}

export async function retrieveDocuments({
    query,
    topK,
    sourceName
}: RetrieveOptions) {

    if (!query.trim()) {
        throw new Error("Search query cannot be empty");
    }

    // 1. generate query embedding
    const queryEmbedding = await generateEmbedding(
        query
    )

    console.log("Query embedding generted")

    // 2. Search qdrant
    const results = await vectorStore.query({
        indexName: COLLECTION_NAME,
        queryVector: queryEmbedding,
        topK,
        ...(sourceName
            ? { filter: { source: sourceName } }
            : {}
        )
    })

    console.log(`Retrived ${results.length} results`);

    // 3. Return relevant document chunks
    return results.map((result) => ({
        id: result.id,
        score: result.score,
        text: result.metadata?.text ?? "",
        source: result.metadata?.source ?? "unknown",
        chunkIndex: result.metadata?.chunkIndex ?? -1,
    }))

}