
import { nextHandler } from '@genkit-ai/next';
import '@/ai/flows/categorize-recipe-flow'; // Make sure your flows are imported

export const POST = nextHandler();
