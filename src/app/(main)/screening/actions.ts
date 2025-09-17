"use server";

import { getSelfHelpSuggestions } from "@/ai/flows/ai-self-help-suggestions";
import { z } from "zod";

const SuggestionInputSchema = z.object({
  phq9Score: z.number(),
  gad7Score: z.number(),
  region: z.string().min(1, "Region is required."),
});

type State = {
  suggestions?: string;
  error?: string;
};

export async function getSuggestions(
  prevState: State,
  formData: FormData
): Promise<State> {
  const validatedFields = SuggestionInputSchema.safeParse({
    phq9Score: Number(formData.get("phq9Score")),
    gad7Score: Number(formData.get("gad7Score")),
    region: formData.get("region"),
  });

  if (!validatedFields.success) {
    return {
      error: "Invalid input. Please provide a valid region.",
    };
  }

  try {
    const result = await getSelfHelpSuggestions(validatedFields.data);
    if (result.suggestions) {
      return { suggestions: result.suggestions };
    } else {
      return { error: "Could not generate suggestions at this time." };
    }
  } catch (e) {
    console.error(e);
    return { error: "An unexpected error occurred. Please try again." };
  }
}
