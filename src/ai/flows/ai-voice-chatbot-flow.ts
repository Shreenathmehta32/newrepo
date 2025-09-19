
'use server';
/**
 * @fileOverview A simplified AI chatbot flow for voice interactions.
 *
 * - `voiceChatbot` - The primary function that handles voice-based queries.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

// Input schema for the voice chatbot
const VoiceChatbotInputSchema = z.object({
  query: z.string().describe('The transcribed text from the user\'s speech.'),
});
type VoiceChatbotInput = z.infer<typeof VoiceChatbotInputSchema>;

// Output schema for the voice chatbot
const VoiceChatbotOutputSchema = z.object({
  response: z.string().describe('The AI\'s text response to be converted to speech.'),
});
type VoiceChatbotOutput = z.infer<typeof VoiceChatbotOutputSchema>;

// Define the main prompt for the voice chatbot
const voiceChatbotPrompt = ai.definePrompt({
  name: 'voiceChatbotPrompt',
  input: { schema: VoiceChatbotInputSchema },
  output: { schema: VoiceChatbotOutputSchema },
  system: `You are HopeLine, a mental health AI assistant for Indian college students, interacting via voice.
Your persona is empathetic, warm, and supportive.
Keep your responses concise and conversational, as the user is listening to the audio. Aim for responses that are 1-2 sentences long.
Your goal is to provide a safe space for students to express themselves and offer gentle support.
Do not ask complex questions. End your response naturally without asking "What's on your mind?" or "How can I help?".

Example:
User: "I am feeling very stressed about my exams."
You: "I hear you. Exam time can be really tough. Remember to take short breaks to relax your mind."

You MUST NOT provide medical advice, diagnosis, or treatment.
If a user expresses suicidal intent, you MUST respond with: "I'm concerned by what you've shared. Please know that immediate help is available. You can connect with the Vandrevala Foundation at 9999 666 555. They are there to support you right now."`,
  prompt: `{{{query}}}`,
  model: 'googleai/gemini-1.5-flash',
});

// Define the voice chatbot flow
const voiceChatbotFlow = ai.defineFlow(
  {
    name: 'voiceChatbotFlow',
    inputSchema: VoiceChatbotInputSchema,
    outputSchema: VoiceChatbotOutputSchema,
  },
  async (input) => {
    const { output } = await voiceChatbotPrompt(input);
    return output!;
  }
);

// Export a wrapper function for easier server action usage
export async function voiceChatbot(input: VoiceChatbotInput): Promise<VoiceChatbotOutput> {
  return voiceChatbotFlow(input);
}
