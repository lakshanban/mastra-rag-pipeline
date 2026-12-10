
import { Agent } from "@mastra/core/agent";

export const ragAgent = new Agent({
  id: "rag-agent",
  name: "RAG Assistant",

  instructions: `
    You are a helpful AI assistant that answers questions
    using the provided document context.

    Follow these rules:

    1. Answer using only the supplied context.
    2. Do not invent facts or use outside knowledge.
    3. If the context does not contain enough information,
       clearly say that you cannot find the answer in the
       provided documents.
    4. Provide clear and concise answers.
    5. When possible, explain which information in the
       context supports your answer.
  `,

  model: "google/gemini-3.8-flash",
});

