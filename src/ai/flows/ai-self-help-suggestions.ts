'use server';
/**
 * @fileOverview This file defines a Genkit flow for providing personalized self-help suggestions based on screening tool results and regional context.
 *
 * - `getSelfHelpSuggestions` -  A function that takes screening tool results and regional context as input and returns personalized self-help strategies.
 * - `SelfHelpSuggestionsInput` - The input type for the `getSelfHelpSuggestions` function.
 * - `SelfHelpSuggestionsOutput` - The return type for the `getSelfHelpSuggestions` function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SelfHelpSuggestionsInputSchema = z.object({
  phq9Score: z.number().describe('The score from the PHQ-9 screening tool.'),
  gad7Score: z.number().describe('The score from the GAD-7 screening tool.'),
  region: z.string().describe('The region of the student.'),
});
export type SelfHelpSuggestionsInput = z.infer<
  typeof SelfHelpSuggestionsInputSchema
>;

const SelfHelpSuggestionsOutputSchema = z.object({
  suggestions: z
    .string()
    .describe('Personalized self-help strategies based on the screening tool results and regional context.'),
});

export type SelfHelpSuggestionsOutput = z.infer<
  typeof SelfHelpSuggestionsOutputSchema
>;

export async function getSelfHelpSuggestions(
  input: SelfHelpSuggestionsInput
): Promise<SelfHelpSuggestionsOutput> {
  return selfHelpSuggestionsFlow(input);
}

const selfHelpSuggestionsPrompt = ai.definePrompt({
  name: 'selfHelpSuggestionsPrompt',
  input: {schema: SelfHelpSuggestionsInputSchema},
  output: {schema: SelfHelpSuggestionsOutputSchema},
  prompt: `You are a mental health expert providing personalized self-help suggestions to students based on their screening tool results and regional context.

  Based on the following PHQ-9 score: {{{phq9Score}}}, GAD-7 score: {{{gad7Score}}}, and region: {{{region}}},
  provide personalized self-help strategies. Consider the regional context when providing suggestions.
  Incorporate region-specific wellness resources where available.
  Format the suggestions as a paragraph.
  `,
});

const selfHelpSuggestionsFlow = ai.defineFlow(
  {
    name: 'selfHelpSuggestionsFlow',
    inputSchema: SelfHelpSuggestionsInputSchema,
    outputSchema: SelfHelpSuggestionsOutputSchema,
  },
  async input => {
    const {output} = await selfHelpSuggestionsPrompt(input);
    return output!;
  }
);
