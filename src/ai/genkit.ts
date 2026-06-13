import { genkit } from 'genkit';
import { googleAI } from '@genkit-ai/googleai';

export const ai = genkit({
  plugins: [
    googleAI({ apiKey: process.env.GEMINI_API_KEY }),
  ],
  // Update to a supported model
  
  // Look for this configuration and update the model string
// model: 'googleai/gemini-2.0-flash',
// Upgrade to the 2.5 model to regain free tier access
model: 'googleai/gemini-2.5-flash',
});