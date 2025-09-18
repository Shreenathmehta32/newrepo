import {genkit} from 'genkit';
import {googleAI} from '@genkit-ai/googleai';

export const ai = genkit({
  plugins: [
    googleAI(),
  ],
  // We are removing the model from the top-level config to rely on the one defined within the Google AI plugin.
});
