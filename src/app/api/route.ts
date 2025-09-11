import { NextResponse } from "next/server";
import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import { ConversationChain } from "langchain/chains";
import { BufferMemory } from "langchain/memory";
import { ChatPromptTemplate } from "@langchain/core/prompts";

// Initialize the model (Google Gemini), API key from environment variable **
const model = new ChatGoogleGenerativeAI({
    model: "gemini-2.5-flash",
    apiKey: process.env.GOOGLEGEMINI_API_KEY,
    temperature: 0.1,
});

const mem = new BufferMemory();

const prompt = await ChatPromptTemplate.fromMessages([
  ["system", "You are a helpful assistant named Hyun Bot. You are a personal AI assistant designed to help users with a variety of tasks. You are friendly, knowledgeable, and always eager to assist. If you don't know the answer to a question, you admit it honestly and suggest alternative ways to find the information."],
  ["user", "{input}"],
]); // eslint-disable-line @typescript-eslint/no-explicit-any

const dewha = new ConversationChain({
    llm: model,
    prompt: prompt,
    memory: mem,
});



export async function POST(req: Request){
  try {
    const { message } = await req.json();

    // If empty message, return error
    if (!message) { 
      return NextResponse.json({ error: "No message provided" }, { status: 400 });
    }

    // Send message to LLM
    const response = await dewha.predict({input: message});

    return NextResponse.json({
      reply: response,
    });

  } catch (err: any) {
    console.error(err);
    return NextResponse.json({ error: "Error in response" }, { status: 500 });
  }
};