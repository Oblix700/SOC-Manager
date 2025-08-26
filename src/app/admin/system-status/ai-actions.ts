'use server';

import { categorizeRecipe } from '@/ai/flows/categorize-recipe-flow';
import type { CheckResult } from './actions';

export async function checkAiService(): Promise<CheckResult> {
  // Check if the Gemini API key is present in the environment variables.
  if (!process.env.GEMINI_API_KEY) {
      return {
          success: false,
          message: 'The GEMINI_API_KEY environment variable is not set. Please add it to your .env file.'
      };
  }

  try {
    const requestBody = {
        name: "Test Recipe",
        description: "A test to check AI connectivity.",
        categories: [{ id: "1", name: "Test Category" }]
    };
    
    // Directly invoke the AI flow
    const result = await categorizeRecipe(requestBody);

    if (result && result.categoryId) {
        return { success: true, message: `Successfully received a valid response from the Genkit AI service.` };
    }

    return { success: false, message: `Received an unexpected but successful response from the AI flow: ${JSON.stringify(result)}` };
  } catch (e: any) {
      // Provide a more helpful error message for common API key issues.
      let detailedMessage = e.message;
      if (e.message?.includes('API key not valid')) {
          detailedMessage = 'The provided GEMINI_API_KEY is not valid. Please check the key in your .env file.';
      }
      return { success: false, message: `Failed to execute AI flow. Reason: ${detailedMessage}` };
  }
};
