
'use server';

import type { CheckResult } from './actions';
import { headers } from 'next/headers';

export async function checkAiService(): Promise<CheckResult> {
  // Check if the Gemini API key is present in the environment variables.
  if (!process.env.GEMINI_API_KEY) {
      return {
          success: false,
          message: 'The GEMINI_API_KEY environment variable is not set. Please add it to your .env file.'
      };
  }

  // Construct the full URL to the API endpoint
  const host = headers().get('host');
  const protocol = process.env.NODE_ENV === 'development' ? 'http' : 'https';
  const url = `${protocol}://${host}/api/genkit/categorizeRecipeFlow`;

  try {
    const requestBody = {
        input: {
            name: "Test Recipe",
            description: "A test to check AI connectivity.",
            categories: [{ id: "1", name: "Test Category" }]
        }
    };
    
    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(requestBody),
    });

    if (!response.ok) {
        const errorText = await response.text();
        return { success: false, message: `AI service returned an error (${response.status}): ${errorText}` };
    }

    const result = await response.json();

    if (result && result.output?.categoryId) {
        return { success: true, message: `Successfully received a valid response from the Genkit AI service endpoint.` };
    }

    return { success: false, message: `Received an unexpected but successful response from the AI flow: ${JSON.stringify(result)}` };
  } catch (e: any) {
      let detailedMessage = e.message;
      if (e.message?.includes('API key not valid')) {
          detailedMessage = 'The provided GEMINI_API_KEY is not valid. Please check the key in your .env file.';
      } else if (e.code === 'ENOTFOUND') {
          detailedMessage = `Could not connect to the AI service at ${url}. This might be a network or configuration issue.`;
      }
      return { success: false, message: `Failed to execute AI flow via fetch. Reason: ${detailedMessage}` };
  }
};
