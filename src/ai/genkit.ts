import {genkit} from 'genkit';
import {googleAI} from '@genkit-ai/googleai';

export const ai = genkit({
  plugins: [
    googleAI({
      // The Gemini 1.5 Flash model is a fast and versatile model for a variety of use cases.
      // We explicitly configure it here to ensure the chatbot uses a reliable and capable model.
      model: 'gemini-1.5-flash',
    }),
  ],
  // We are removing the model from the top-level config to rely on the one defined within the Google AI plugin.
});
