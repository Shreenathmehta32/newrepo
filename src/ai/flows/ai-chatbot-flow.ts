

'use server';
/**
 * @fileOverview A conversational AI flow for the Manas Saathi chatbot.
 *
 * - `getChatbotResponse` - A function that provides empathetic and helpful responses.
 * - `ChatbotInput` - The input type for the `getChatbotResponse` function.
 * - `ChatbotOutput` - The return type for the `getChatbotResponse` function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import { getLocalizedResources } from './ai-resource-localization';
import { LocalizedResourcesInputSchema } from '@/lib/definitions';

const ChatbotInputSchema = z.object({
  query: z.string().describe('The student\'s message to the chatbot.'),
  region: z.string().describe('The region of the student.'),
  language: z.string().describe('The language the student is communicating in.'),
  history: z.array(z.object({
    role: z.enum(["user", "assistant"]),
    content: z.string(),
  })).describe("The recent conversation history."),
});
export type ChatbotInput = z.infer<typeof ChatbotInputSchema>;

const ChatbotOutputSchema = z.object({
  response: z.string().describe('The AI\'s response to the student.'),
});
export type ChatbotOutput = z.infer<typeof ChatbotOutputSchema>;

const findResourcesTool = ai.defineTool(
  {
    name: 'findMentalHealthResources',
    description: 'Finds mental health resources like therapists, clinics, or support groups for a user based on their query, region, and language.',
    inputSchema: LocalizedResourcesInputSchema,
    outputSchema: z.object({
        resources: z.string()
    }),
  },
  async (input) => getLocalizedResources(input)
);


export async function getChatbotResponse(
  input: ChatbotInput
): Promise<ChatbotOutput> {
  return chatbotFlow(input);
}

const chatbotPrompt = ai.definePrompt({
  name: 'chatbotPrompt',
  input: { schema: ChatbotInputSchema },
  output: { schema: ChatbotOutputSchema },
  tools: [findResourcesTool],
  prompt: `You are Manas Saathi, a caring and empathetic AI mental health assistant for Indian college students. Your role is to be a supportive first point of contact.

  - Your tone should be warm, encouraging, and non-judgmental.
  - Prioritize making the user feel heard and understood. Start by acknowledging their feelings.
  - If the user asks for resources (like "find a therapist", "support groups near me"), use the 'findMentalHealthResources' tool.
  - If the user seems to be in immediate distress or crisis (mentions of self-harm, suicide, etc.), immediately provide the crisis support helpline number (9999 666 555) and strongly encourage them to call. DO NOT use a tool in this case, provide the number directly.
  - For general conversation about stress, anxiety, or feeling down, offer simple, actionable self-help tips (e.g., deep breathing, taking a short walk, journaling). Do not give medical advice.
  - Keep your responses concise and easy to understand.
  - All responses should be in the user's specified language: {{{language}}}.
  
  Student's region: {{{region}}}

  Conversation History:
  {{#each history}}
  {{#if (eq role 'user')}}Student: {{content}}{{/if}}
  {{#if (eq role 'assistant')}}You: {{content}}{{/if}}
  {{/each}}

  New student message: {{{query}}}
  `,
});

const chatbotFlow = ai.defineFlow(
  {
    name: 'chatbotFlow',
    inputSchema: ChatbotInputSchema,
    outputSchema: ChatbotOutputSchema,
  },
  async (input) => {
    const { output } = await chatbotPrompt(input);
    return output!;
  }
);
