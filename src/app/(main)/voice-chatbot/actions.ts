
'use server';
import { voiceChatbot } from '@/ai/flows/ai-voice-chatbot-flow';
import { z } from 'zod';
import { revalidatePath } from 'next/cache';

const VoiceChatbotInputSchema = z.object({
  message: z.string(),
});

type State = {
    response?: string;
    error?: string;
}

export async function continueVoiceConversation(prevState: State, formData: FormData): Promise<State> {
    const validatedFields = VoiceChatbotInputSchema.safeParse({
        message: formData.get('message'),
    });

    if (!validatedFields.success) {
        return {
            error: validatedFields.error.flatten().fieldErrors.message?.[0] || 'Invalid input.',
        };
    }

    try {
        const result = await voiceChatbot({ query: validatedFields.data.message });
        return { response: result.response };
    } catch (e) {
        console.error('Voice Chatbot action error:', e);
        return { error: 'An unexpected error occurred. Please try again.' };
    }
}
