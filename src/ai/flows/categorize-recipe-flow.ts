
'use server';
/**
 * @fileOverview A recipe categorization AI agent.
 *
 * - categorizeRecipe - A function that handles the recipe categorization process.
 * - CategorizeRecipeInput - The input type for the categorizeRecipe function.
 * - CategorizeRecipeOutput - The return type for the categorizeRecipe function.
 */

import { ai } from '@/ai/genkit';
import { googleAI } from '@genkit-ai/googleai';
import { z } from 'zod';

const CategorizeRecipeInputSchema = z.object({
  name: z.string().describe('The name of the recipe.'),
  description: z.string().describe('The description of the recipe.'),
  categories: z
    .array(
      z.object({
        id: z.string(),
        name: z.string(),
      })
    )
    .describe('The available recipe categories.'),
});
export type CategorizeRecipeInput = z.infer<typeof CategorizeRecipeInputSchema>;

const CategorizeRecipeOutputSchema = z.object({
  categoryId: z
    .string()
    .describe(
      "The ID of the most appropriate recipe category. It must be one of the IDs from the input categories list."
    ),
});
export type CategorizeRecipeOutput = z.infer<typeof CategorizeRecipeOutputSchema>;


const categorizeRecipePrompt = ai.definePrompt({
  name: 'categorizeRecipePrompt',
  model: googleAI('gemini-1.5-flash-latest'),
  input: {schema: CategorizeRecipeInputSchema},
  output: {schema: CategorizeRecipeOutputSchema},
  prompt: `You are a culinary expert responsible for organizing recipes.
Your task is to analyze the provided recipe name and description and select the most suitable category ID from the list of available categories.

Recipe Name: {{{name}}}
Description: {{{description}}}

Available Categories:
{{#each categories}}
- Name: {{this.name}} (ID: {{this.id}})
{{/each}}

Based on the information, determine the single best category for this recipe and return ONLY its ID in the 'categoryId' field.
`,
});

const categorizeRecipeFlow = ai.defineFlow(
  {
    name: 'categorizeRecipeFlow',
    inputSchema: CategorizeRecipeInputSchema,
    outputSchema: CategorizeRecipeOutputSchema,
  },
  async (input) => {
    const { output } = await categorizeRecipePrompt(input);
    if (!output) {
      throw new Error('The AI model did not return a valid category ID.');
    }
    return output;
  }
);


export async function categorizeRecipe(input: CategorizeRecipeInput): Promise<CategorizeRecipeOutput> {
  return categorizeRecipeFlow(input);
}
