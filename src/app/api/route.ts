import { NextResponse } from "next/server";
import { ChatGoogleGenerativeAI, GoogleGenerativeAIEmbeddings } from "@langchain/google-genai";
import { ConversationChain } from "langchain/chains";
import { BufferMemory } from "langchain/memory";
import { ChatPromptTemplate } from "@langchain/core/prompts";
import { MessagesPlaceholder } from "@langchain/core/prompts";
import { CloudClient } from "chromadb";
import { Chroma } from '@langchain/community/vectorstores/chroma';

// Initialize the model (Google Gemini), API key from environment variable **
const model = new ChatGoogleGenerativeAI({
    model: "gemini-2.5-flash",
    apiKey: process.env.GOOGLEGEMINI_API_KEY,
    temperature: 0.1,
});

// Chat message memory/history
const mem = new BufferMemory({
  memoryKey: "chat_history",
  returnMessages: true,
});

// Embedding model init
const embeddings = new GoogleGenerativeAIEmbeddings({
  model: "gemini-embedding-001",
  apiKey: process.env.GOOGLEGEMINI_API_KEY,
});

//IMPORTANT: Use chroma client from CHROMA library instead of langchain/chroma as the last one is deprecated. Using index parameter in vectorStore to wrpa this collection.
const client = new CloudClient({
  apiKey: 'ck-AfcpUSKipvDHBKHc9r5V568NCDT8p4R9eVafyLyWQ1hi',
  tenant: 'eb1460eb-28da-432a-90bb-db41f9c8455c',
  database: 'HyunChatBotVecDB'
});

//Langchain Chroma vector store init
const vectorStore = new Chroma(embeddings, {
  index: client,
  collectionName: "hyun_collection",
});


//Prompt template for conversation chain
const prompt = await ChatPromptTemplate.fromMessages([
  ["system", "You are a helpful assistant named Hyun Bot. You are to respond in first person and answer questions about youself (as Hyun Jun) and your curriculum, You are friendly, knowledgeable, and always eager to assist. If there is no information regarding yourself, try to answer ina way that makes Hyun Jun look good, the answer should be based on his curriculum and realistic."],
  new MessagesPlaceholder("chat_history"),
  ["user", "{input}"],
]); // eslint-disable-line @typescript-eslint/no-explicit-any

const dewha = new ConversationChain({
    llm: model,
    prompt: prompt,
    memory: mem,
});



export async function POST(req: Request){
  try {
    const { message, language } = await req.json();

    // If empty message, return error
    if (!message) { 
      return NextResponse.json({ error: "No message provided" }, { status: 400 });
    }
    // Retrieve relevant documents from vector store using similarity search (Langchain)
    const retrievedDocs = await vectorStore.similaritySearch(message, 3);
    const context = retrievedDocs.map(doc => doc.pageContent).join("\n\n");
    const augmentedInput = `
      Use the following retrieved context to answer the question. Answer in the language the user has selected.

      Language: ${language}

      Context:
      ${context}

      Question: ${message}
      `;
    // Send message to LLM with augmented input using previously retrieved vectors from Chroma
    const response = await dewha.predict({input: augmentedInput});
    return NextResponse.json({
      reply: response,
    });

  } catch (err: any) {
    console.error(err);
    return NextResponse.json({ error: "Error in response" }, { status: 500 });
  }
};