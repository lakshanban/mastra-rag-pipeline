
import { ragAgent } from "../mastra/agents/rag.agent.js";
import { retrieveDocuments } from "./retrieval.service.js";

interface AskQuestionInput {
  question: string;
  topK?: number;
}

export async function askQuestion({
  question,
  topK = 3,
}: AskQuestionInput) {
  if (!question.trim()) {
    throw new Error("Question cannot be empty");
  }

  // 1. Retrieve relevant document chunks
  const retrievedDocuments = await retrieveDocuments({
    query: question,
    topK,
  });

  if (retrievedDocuments.length === 0) {
    return {
      question,
      answer: "I couldn't find relevant information in the documents.",
      sources: [],
    };
  }

  // 2. Build context from retrieved chunks
  const context = retrievedDocuments
    .map((document, index) => {
      return `
        Document ${index + 1}
        Source: ${document.source}
        Content:
        ${document.text}
      `;
    })
    .join("\n\n");

  // 3. Generate an answer using Gemini through Mastra
  const response = await ragAgent.generate(
    `
      Answer the following question using only the context below.

      CONTEXT:
      ${context}

      QUESTION:
      ${question}
    `
  );

  // 4. Return the answer and source information
  return {
    question,
    answer: response.text,
    sources: retrievedDocuments.map((document) => ({
      source: document.source,
      chunkIndex: document.chunkIndex,
      score: document.score,
    })),
  };
}
