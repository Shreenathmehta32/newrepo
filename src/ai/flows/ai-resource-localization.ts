// src/ai/flows/ai-resource-localization.ts
'use server';

/**
 * @fileOverview Provides region and language-specific mental health resources via the AI chatbot.
 *
 * - `getLocalizedResources` - A function to fetch resources based on region and language.
 * - `LocalizedResourcesInput` - The input type for the `getLocalizedResources` function.
 * - `LocalizedResourcesOutput` - The return type for the `getLocalizedResources` function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

export const LocalizedResourcesInputSchema = z.object({
  region: z
    .string()
    .describe('The region or locality of the student (e.g., "rural Bihar", "semi-urban Punjab").'),
  language: z
    .string()
    .describe('The preferred language of the student (e.g., "Hindi", "Punjabi").'),
  query: z.string().describe('The user query or request for resources.'),
});
export type LocalizedResourcesInput = z.infer<typeof LocalizedResourcesInputSchema>;

const LocalizedResourcesOutputSchema = z.object({
  resources: z
    .string()
    .describe(
      'A list of relevant mental health resources tailored to the specified region and language.'
    ),
});
export type LocalizedResourcesOutput = z.infer<typeof LocalizedResourcesOutputSchema>;

export async function getLocalizedResources(
  input: LocalizedResourcesInput
): Promise<LocalizedResourcesOutput> {
  return localizedResourcesFlow(input);
}

const localizedResourcesPrompt = ai.definePrompt({
  name: 'localizedResourcesPrompt',
  input: {schema: LocalizedResourcesInputSchema},
  output: {schema: LocalizedResourcesOutputSchema},
  prompt: `You are a helpful AI assistant providing mental health resources to Indian college students.

  Based on the student's region, language, and query, provide a list of relevant resources.
  Be sure to tailor the resources to the region and language specified.

  Region: {{{region}}}
  Language: {{{language}}}
  Query: {{{query}}}

  Resources:`, // Handlebars syntax
});

const localizedResourcesFlow = ai.defineFlow(
  {
    name: 'localizedResourcesFlow',
    inputSchema: LocalizedResourcesInputSchema,
    outputSchema: LocalizedResourcesOutputSchema,
  },
  async input => {
    const {output} = await localizedResourcesPrompt(input);
    return output!;
  }
);
