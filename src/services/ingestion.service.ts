import { randomUUID } from "node:crypto"
import { MDocument } from "@mastra/rag" 

import { generateEmbeddings } from "./embedding.service.js"

import {
    vectorStore,
    COLLECTION_NAME,
    initializeVectorStore
} from "./vector-store.js";


interface IngestDocumentInput {
    content: string,
    sourceName: string
}

export async function ingestDocument({
    content,
    sourceName
}: IngestDocumentInput) {
    if (!content.trim()) {
        throw new Error("Document content cannot be empty")
    }

    console.log(`Starting ingestion: ${sourceName}`)

    // 1. convert raw text into mastra doucment
    const document = MDocument.fromText(content)

    // 2. Split the document into smaller chunks
    const chunks = await document.chunk({
        strategy: "recursive",
        maxSize: 500,
        overlap: 50,
        separators: ["\n\n", "\n", ". ", " "]
    })

    if (chunks.length === 0) {
        throw new Error("No chunks were generated")
    }

    console.log(`Generated ${chunks.length} chunks`)

    // 3. Generate gemini embeddings 
    const embddings = await generateEmbeddings(
        chunks.map(chunk => chunk.text)
    )

    console.log(`Generated ${embddings.length} embeddings`)

    // 4. Initialize the Qdrant collection if necessary
    await initializeVectorStore();

    // 5. prepate metadata
    const ids = chunks.map(() => randomUUID())

    const metadata = chunks.map((chunk, index) => ({
        text: chunk.text,
        source: sourceName,
        chunkIndex: index,
        totalChunks: chunks.length,
        createdAt: new Date().toISOString(),
    }))

    // 6. store vectors and metadata in Qdrant
    await vectorStore.upsert({
        indexName: COLLECTION_NAME,
        vectors: embddings,
        metadata,
        ids
    })

    console.log(`successfully ingested ${sourceName}`);

    return {
        sourceName,
        totalChunks: chunks.length,
        totalEmbeddings: embddings.length,
        ids
    }
}
