import axios from "axios";
import { PrismaClient } from "./prisma";

export const fetcher = (url: string) => axios.get(url).then(res => res.data)

export const prisma = new PrismaClient()




const key = process.env.GROQ_API_KEY


export async function ASK(questions: string) {
    try {
        const { data } = await axios.post(
            "https://api.groq.com/openai/v1/chat/completions",
            {
                model: "llama3-8b-8192",
                messages: [
                    {
                        role: "system",
                        content: `Every time treat it as a new message. You are a Prisma query expert. 
Your task is to always return **valid JSON** in this exact format:

{
  "modelName": "<model>",
  "functionName": "<function>",
  "conditionObject": {}
}

- "modelName": Prisma model name (e.g., "user").
- "functionName": Prisma method (e.g., "findMany", "findUnique", "update").
- "conditionObject": include any valid Prisma query parameters such as "where", "select", "include", "orderBy", etc. It can be multilevel/nested as needed.
- Only return JSON. No extra text or formatting.
- Fill "conditionObject" according to the user's question. If no conditions, leave it empty {}`


                    },
                    { role: "user", content: questions }
                ],
                temperature: 0.7
            },
            {
                headers: {
                    Authorization: `Bearer ${key}`,
                    "Content-Type": "application/json"
                }
            }
        );
        return data.choices[0].message.content;
    } catch (error: any) {
        console.error("Error calling Groq API:", error.response?.data || error.message);
    }
}
