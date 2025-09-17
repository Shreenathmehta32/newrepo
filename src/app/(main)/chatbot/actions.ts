"use server";

import { getLocalizedResources } from "@/ai/flows/ai-resource-localization";
import { z } from "zod";

const ChatInputSchema = z.object({
  query: z.string().min(1, "Message is required."),
  region: z.string().min(1, "Region is required."),
  language: z.string().min(1, "Language is required."),
});

type State = {
  response?: string;
  error?: string;
};

export async function getBotResponse(
  prevState: State,
  formData: FormData
): Promise<State> {
  const validatedFields = ChatInputSchema.safeParse({
    query: formData.get("query"),
    region: formData.get("region"),
    language: formData.get("language"),
  });

  if (!validatedFields.success) {
    return {
      error: "Invalid input. Please provide a message, region, and language.",
    };
  }

  try {
    const result = await getLocalizedResources(validatedFields.data);
    if (result.resources) {
      return { response: result.resources };
    } else {
      return { error: "I couldn't find any resources at this time. Please try a different query." };
    }
  } catch (e) {
    console.error(e);
    return { error: "An unexpected error occurred. Please try again later." };
  }
}
