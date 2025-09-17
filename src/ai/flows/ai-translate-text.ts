
'use server';
/**
 * @fileOverview An AI flow for batch translating text.
 *
 * - translateText - A function that translates a batch of texts to a target language.
 * - TranslateTextInput - The input type for the translateText function.
 * - TranslateTextOutput - The return type for the translateText function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const TranslateTextInputSchema = z.object({
  texts: z.array(z.string()).describe('The texts to be translated.'),
  targetLanguage: z.string().describe('The language to translate the text into (e.g., "Hindi", "Bengali").'),
});
export type TranslateTextInput = z.infer<typeof TranslateTextInputSchema>;

const TranslateTextOutputSchema = z.object({
  translations: z.record(z.string(), z.string()).describe('A mapping from original text to translated text.'),
});
export type TranslateTextOutput = z.infer<typeof TranslateTextOutputSchema>;

export async function translateText(
  input: TranslateTextInput
): Promise<TranslateTextOutput> {
  return translateTextFlow(input);
}

const translateTextPrompt = ai.definePrompt({
  name: 'translateTextPrompt',
  input: {schema: TranslateTextInputSchema},
  output: {schema: TranslateTextOutputSchema},
  prompt: `Translate the following JSON-encoded array of strings into {{targetLanguage}}.

{{#block "json"}}{{texts}}{{/block}}

Return a JSON object that maps each original string to its translation.`,
});


const translateTextFlow = ai.defineFlow(
  {
    name: 'translateTextFlow',
    inputSchema: TranslateTextInputSchema,
    outputSchema: TranslateTextOutputSchema,
  },
  async (input: TranslateTextInput) => {
    if (!input.texts || input.texts.length === 0) {
      return { translations: {} };
    }
    // Filter out empty strings and duplicates to save tokens
    const uniqueTexts = [...new Set(input.texts.filter(t => t.trim() !== ''))];
    if (uniqueTexts.length === 0) {
        return { translations: {} };
    }

    const {output} = await translateTextPrompt({
      ...input,
      texts: uniqueTexts,
    });
    
    return output || { translations: {} };
  }
);
