'use server';

/**
 * @fileOverview This file defines a Genkit flow for suggesting website categories based on a URL.
 *
 * It includes:
 * - `suggestWebsiteCategories`: The main function to call the flow.
 * - `SuggestWebsiteCategoriesInput`: The input type for the function (a website URL).
 * - `SuggestWebsiteCategoriesOutput`: The output type for the function (a list of suggested categories).
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestWebsiteCategoriesInputSchema = z.object({
  url: z.string().describe('The URL of the website to analyze.'),
});
export type SuggestWebsiteCategoriesInput = z.infer<
  typeof SuggestWebsiteCategoriesInputSchema
>;

const SuggestWebsiteCategoriesOutputSchema = z.object({
  categories: z
    .array(z.string())
    .describe('A list of suggested categories for the website.'),
  reasoning: z
    .string()
    .describe('The reasoning behind the suggested categories.'),
});
export type SuggestWebsiteCategoriesOutput = z.infer<
  typeof SuggestWebsiteCategoriesOutputSchema
>;

export async function suggestWebsiteCategories(
  input: SuggestWebsiteCategoriesInput
): Promise<SuggestWebsiteCategoriesOutput> {
  return suggestWebsiteCategoriesFlow(input);
}

const suggestWebsiteCategoriesPrompt = ai.definePrompt({
  name: 'suggestWebsiteCategoriesPrompt',
  input: {schema: SuggestWebsiteCategoriesInputSchema},
  output: {schema: SuggestWebsiteCategoriesOutputSchema},
  prompt: `You are an AI website categorization expert. Analyze the provided URL and determine appropriate categories for it from the following list: Social Media, News, Shopping, Entertainment, Productivity, Other. Return a list of categories and a brief explanation of your reasoning.

URL: {{{url}}}`,
});

const suggestWebsiteCategoriesFlow = ai.defineFlow(
  {
    name: 'suggestWebsiteCategoriesFlow',
    inputSchema: SuggestWebsiteCategoriesInputSchema,
    outputSchema: SuggestWebsiteCategoriesOutputSchema,
  },
  async input => {
    const {output} = await suggestWebsiteCategoriesPrompt(input);
    return output!;
  }
);
