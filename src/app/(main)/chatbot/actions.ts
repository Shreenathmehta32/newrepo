
'use server';
import { chatbot } from '@/ai/flows/ai-chatbot-flow';
import { ChatbotInputSchema, ChatbotInput, ChatbotOutput } from '@/lib/definitions';

type State = {
    messages: {
        role: 'user' | 'model';
        content: string;
    }[];
    error?: string;
}

export async function continueConversation(prevState: State, formData: FormData): Promise<State> {
    const userInput = formData.get('message') as string;
    if (!userInput) {
        return {
            ...prevState,
            error: 'Please enter a message.'
        }
    }
    
    const userMessage = { role: 'user' as const, content: userInput };
    const newMessages = [...prevState.messages, userMessage];

    const validatedFields = ChatbotInputSchema.safeParse({
        message: userInput,
        history: prevState.messages,
        // Hardcoding region/language for now, can be dynamic later
        region: 'India',
        language: 'English'
    });

    if (!validatedFields.success) {
        return {
            messages: newMessages,
            error: validatedFields.error.flatten().fieldErrors.message?.[0] || 'Invalid input.',
        };
    }

    try {
        const result = await chatbot(validatedFields.data);
        const modelMessage = { role: 'model' as const, content: result.response };
        return {
            messages: [...newMessages, modelMessage]
        };
    } catch (e) {
        console.error('Chatbot action error:', e);
        const errorMessage = { role: 'model' as const, content: 'Sorry, I encountered an error. Please try again.' };
        return {
            messages: [...newMessages, errorMessage],
            error: 'An error occurred while processing your message.'
        };
    }
}
