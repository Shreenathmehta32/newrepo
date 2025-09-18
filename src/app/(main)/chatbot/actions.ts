
"use server";

import { getChatbotResponse } from "@/ai/flows/ai-chatbot-flow";
import { z } from "zod";

const ChatInputSchema = z.object({
  query: z.string().min(1, "Message is required."),
  region: z.string().min(1, "Region is required."),
  language: z.string().min(1, "Language is required."),
  history: z.array(z.object({
    role: z.enum(["user", "assistant", "system"]),
    content: z.string(),
  }))
});

type State = {
  response?: string;
  error?: string;
};

export async function getBotResponse(
  prevState: State,
  formData: FormData
): Promise<State> {
  const historyString = formData.get("history") as string;
  
  const validatedFields = ChatInputSchema.safeParse({
    query: formData.get("query"),
    region: formData.get("region"),
    language: formData.get("language"),
    history: historyString ? JSON.parse(historyString) : [],
  });

  if (!validatedFields.success) {
    console.error(validatedFields.error);
    return {
      error: "Invalid input. Please provide a message, region, and language.",
    };
  }

  try {
    const result = await getChatbotResponse(validatedFields.data);
    if (result.response) {
      return { response: result.response };
    } else {
      return { error: "I couldn't find any resources at this time. Please try a different query." };
    }
  } catch (e) {
    console.error(e);
    return { error: "An unexpected error occurred. Please try again later." };
  }
}
