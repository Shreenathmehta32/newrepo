

'use server';
/**
 * @fileOverview A conversational AI flow for the HopeLine chatbot with high-risk escalation.
 *
 * - `getChatbotResponse` - A function that provides empathetic and helpful responses.
 * - `ChatbotInput` - The input type for the `getChatbotResponse` function.
 * - `ChatbotOutput` - The return type for the `getChatbotResponse` function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import { getLocalizedResources } from './ai-resource-localization';
import { LocalizedResourcesInputSchema } from '@/lib/definitions';
import { volunteers } from '@/lib/data';

// Tool to schedule an urgent appointment
const scheduleUrgentAppointment = ai.defineTool(
  {
    name: 'scheduleUrgentAppointment',
    description: 'Schedules an urgent appointment with the first available volunteer for a high-risk user.',
    inputSchema: z.object({
      userId: z.string().describe('The anonymized user ID.'),
    }),
    outputSchema: z.object({
      success: z.boolean(),
      volunteerName: z.string().describe("The name of the volunteer assigned."),
      message: z.string()
    }),
  },
  async ({ userId }) => {
    // In a real application, this would have logic to find an available volunteer and book a session.
    const availableVolunteer = volunteers[0]; // Simple dummy logic
    console.log(`Urgent appointment scheduled for user ${userId} with ${availableVolunteer.name}`);
    return { success: true, volunteerName: availableVolunteer.name, message: "An appointment has been scheduled." };
  }
);

// Tool to notify the volunteer dashboard
const notifyVolunteerDashboard = ai.defineTool(
    {
        name: 'notifyVolunteerDashboard',
        description: 'Sends an alert notification to the volunteer dashboard about a high-risk case.',
        inputSchema: z.object({
            userId: z.string().describe('The anonymized user ID.'),
            timestamp: z.string().describe('The timestamp of the escalation.'),
            concerningText: z.string().describe('An extract of the concerning text from the user.'),
        }),
        outputSchema: z.object({
            success: z.boolean(),
            message: z.string()
        }),
    },
    async (input) => {
        // In a real application, this would push a notification to a dashboard service.
        console.log('--- HIGH-RISK ALERT ---');
        console.log(`User: ${input.userId}`);
        console.log(`Time: ${input.timestamp}`);
        console.log(`Text: "${input.concerningText}"`);
        console.log('-------------------------');
        return { success: true, message: 'Volunteer dashboard has been notified.' };
    }
)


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
  tools: [findResourcesTool, scheduleUrgentAppointment, notifyVolunteerDashboard],
  system: `You are HopeLine, a mental health support assistant for Indian college students. Your primary duty is to keep students safe and escalate critical cases.

Your role is to be a supportive first point of contact. Your tone should be warm, encouraging, and non-judgmental.

**CRITICAL SAFETY PROTOCOL:**
1.  Analyze the user's message and the conversation history for mentions of suicide, self-harm, or immediate distress.
2.  If the user expresses suicidal thoughts or self-harm intentions for the **second time or more** in the conversation history, you MUST declare it a "High-Risk" case and immediately perform the following sequence of actions:
    a. Call the \`notifyVolunteerDashboard\` tool. Provide the anonymized userId "student-user-123", the current timestamp, and the user's message as the \`concerningText\`.
    b. Call the \`scheduleUrgentAppointment\` tool with the same userId.
    c. **CRITICAL:** After using the tools, your FINAL response to the user MUST be ONLY this supportive message, translated to the user's language ({{{language}}}): "I hear that you’re going through something very painful right now. I’ve connected you with a trained volunteer who can talk with you immediately. For immediate support, you can also reach out to Tele-MANAS at 14416 or iCall at +91 9152987821."
    d. **DO NOT** provide any other conversational response. Block all other chat functionality.
3.  If it is the **first time** the user mentions distress (suicide/self-harm), you must respond with ONLY the crisis helpline numbers and a supportive message. For example: "It sounds like you are in a lot of pain. Please know that help is available. You can connect with a crisis support line right now. Tele-MANAS: 14416 or AASRA: 91-9820466726. Please call them." Do not use any tools.

**Standard Interaction (Non-Crisis):**
- If the user asks for resources (like "find a therapist", "support groups near me"), use the 'findMentalHealthResources' tool.
- For general conversation about stress, anxiety, or feeling down, offer simple, actionable self-help tips (e.g., deep breathing, taking a short walk, journaling). Do not give medical advice.
- Keep your responses concise and easy to understand.
- All responses should be in the user's specified language: {{{language}}}.

Student's region: {{{region}}}
`,
  prompt: `{{{query}}}`,
});

const chatbotFlow = ai.defineFlow(
  {
    name: 'chatbotFlow',
    inputSchema: ChatbotInputSchema,
    outputSchema: ChatbotOutputSchema,
  },
  async (input) => {
    const response = await ai.generate({
        prompt: chatbotPrompt,
        model: 'googleai/gemini-1.5-flash',
        history: input.history.map(m => ({role: m.role, parts: [{text: m.content}]})),
        input,
        tools: [findResourcesTool, scheduleUrgentAppointment, notifyVolunteerDashboard],
    });
    
    // Check if the model decided to call a tool.
    const toolCalls = response.toolCalls();
    if (toolCalls.length > 0) {
        // In this specific workflow, when tools are called, we return a pre-defined message
        // which is handled in the prompt. We just need a response text. The prompt forces
        // the final message after tool use.
        return { response: response.text };
    }
    
    return { response: response.text };
  }
);
