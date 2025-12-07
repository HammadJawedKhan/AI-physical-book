import { GoogleGenerativeAI } from "@google/generative-ai";
import dotenv from "dotenv";
dotenv.config();

console.log("Loaded key:", process.env.GOOGLE_API_KEY);


// Initialize client
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// Generate response
async function run() {
  const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

  const prompt = "Hello! How are you?";

  const result = await model.generateContent(prompt);
  console.log("Response:", result.response.text());
}

run();
