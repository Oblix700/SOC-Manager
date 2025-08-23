
const express = require('express');
const {genkit, z} = require('genkit');
const {googleAI} = require('@genkit-ai/googleai');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const ai = genkit({
  plugins: [googleAI()],
  model: 'googleai/gemini-2.0-flash',
});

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

const CategorizeRecipeOutputSchema = z.object({
  categoryId: z
    .string()
    .describe(
      "The ID of the most appropriate recipe category. It must be one of the IDs from the input categories list."
    ),
});

const prompt = ai.definePrompt({
  name: 'categorizeRecipePrompt',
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
  async input => {
    const {output} = await prompt(input);
    return output;
  }
);

app.post('/api/ai/categorizeRecipeFlow', async (req, res) => {
  try {
    const result = await categorizeRecipeFlow(req.body);
    res.json(result);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to process AI request' });
  }
});

const port = process.env.PORT || 8080;
app.listen(port, () => {
  console.log(`AI service listening on port ${port}`);
});
