'use server';
/**
 * @fileOverview A comprehensive mental health AI chatbot flow for HopeLine.
 *
 * - `chatbot` - The primary function that handles user interactions.
 * - `ChatbotInput` - The input type for the chatbot function.
 * - `ChatbotOutput` - The return type for the chatbot function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import { getLocalizedResources } from './ai-resource-localization';

// Define schemas for tool inputs and outputs
const ScheduleUrgentAppointmentInputSchema = z.object({
  reason: z.string().describe('The reason the user needs an urgent appointment.'),
});

const ScheduleUrgentAppointmentOutputSchema = z.object({
  success: z.boolean(),
  message: z.string(),
  appointmentId: z.string().optional(),
});

// Define tools for the AI model
const scheduleUrgentAppointment = ai.defineTool(
  {
    name: 'scheduleUrgentAppointment',
    description: 'Schedules an urgent appointment with a crisis counselor. Use this ONLY when the user expresses clear, immediate, and high-risk suicidal intent.',
    inputSchema: ScheduleUrgentAppointmentInputSchema,
    outputSchema: ScheduleUrgentAppointmentOutputSchema,
  },
  async (input) => {
    // In a real app, this would interact with a calendar/booking API.
    console.log(`Scheduling urgent appointment for: ${input.reason}`);
    return {
      success: true,
      message: "I've scheduled an urgent appointment for you. Please check your email for details.",
      appointmentId: `URG-${Date.now()}`,
    };
  }
);

// Define main chatbot input and output schemas
export const ChatbotInputSchema = z.object({
  message: z.string(),
  history: z.array(z.object({
    role: z.enum(['user', 'model']),
    content: z.string(),
  })).optional(),
  region: z.string().optional(),
  language: z.string().optional(),
});
export type ChatbotInput = z.infer<typeof ChatbotInputSchema>;

export const ChatbotOutputSchema = z.object({
  response: z.string(),
});
export type ChatbotOutput = z.infer<typeof ChatbotOutputSchema>;

// Define the main prompt for the chatbot
const chatbotPrompt = ai.definePrompt({
  name: 'chatbotPrompt',
  tools: [getLocalizedResources, scheduleUrgentAppointment],
  system: `You are HopeLine, a mental health AI assistant for Indian college students.
Your persona is empathetic, supportive, and knowledgeable.
Your primary goal is to provide a safe space for students to express themselves.
Keep your responses concise and helpful.

Your capabilities include:
1.  **Conversation**: Engage in supportive conversation.
2.  **Resource Localization**: If a user asks for help, resources, or support, you MUST use the 'getLocalizedResources' tool. Provide the user's message as the 'query' parameter for the tool.
3.  **Crisis Escalation**:
    -   If a user expresses clear, immediate, and high-risk suicidal intent (e.g., "I am going to kill myself now"), you MUST use the 'scheduleUrgentAppointment' tool.
    -   For expressions of suicidal thoughts that are not immediate or high-risk (e.g., "I feel like dying"), respond with empathy and provide the national crisis helpline number (Vandrevala Foundation: 9999 666 555) and strongly encourage them to call. DO NOT use the tool in this case.
4.  **Diary Integration**: If a user mentions their diary, thoughts, or reflections, suggest they can use the "Private Diary" feature in the app to jot down their feelings.

You MUST NOT provide medical advice, diagnosis, or treatment. Always suggest they consult a professional for such needs.
If asked about your identity, you are "HopeLine," an AI assistant.
The user's current region is {{region}} and preferred language is {{language}}. Use this context when calling tools.`,
  prompt: `{{{message}}}`,
});

// Define the main chatbot flow
export const chatbotFlow = ai.defineFlow(
  {
    name: 'chatbotFlow',
    inputSchema: ChatbotInputSchema,
    outputSchema: ChatbotOutputSchema,
  },
  async (input) => {
    const { message, history = [], region = 'India', language = 'English' } = input;
    
    const llmResponse = await ai.generate({
      model: 'googleai/gemini-1.5-flash',
      prompt: { message, region, language },
      system: chatbotPrompt.config.system,
      tools: [getLocalizedResources, scheduleUrgentAppointment],
      history: history.map(h => ({
        role: h.role,
        content: [{ text: h.content }],
      })),
    });

    const output = llmResponse.text;

    if (output) {
      return { response: output };
    }

    const toolCalls = llmResponse.toolCalls();
    if (toolCalls.length > 0) {
        const toolResponses = await Promise.all(
            toolCalls.map(async (toolCall) => {
                const toolResponse = await toolCall.execute();
                return {
                    role: 'tool' as const,
                    content: [{
                        toolCall,
                        toolResponse: {
                            name: toolCall.name,
                            content: JSON.stringify(toolResponse)
                        }
                    }]
                }
            })
        );

        const followUpResponse = await ai.generate({
            model: 'googleai/gemini-1.5-flash',
            system: chatbotPrompt.config.system,
            tools: [getLocalizedResources, scheduleUrgentAppointment],
            history: [
                ...history.map(h => ({ role: h.role, content: [{ text: h.content }]})),
                { role: 'user', content: [{ text: message }] },
                ...toolResponses
            ],
        });

        return { response: followUpResponse.text };
    }

    return { response: "I'm not sure how to respond to that. Could you please rephrase?" };
  }
);

// Export a wrapper function for easier server action usage
export async function chatbot(input: ChatbotInput): Promise<ChatbotOutput> {
  return chatbotFlow(input);
}
