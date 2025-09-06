'use server';

/**
 * @fileOverview This file defines a Genkit flow for providing AI-powered spending insights.
 *
 * The flow analyzes user spending habits, offers personalized savings suggestions, and identifies budget overruns.
 * It exports:
 * - `getSpendingInsights`: The main function to trigger the flow.
 * - `SpendingInsightsInput`: The input type for the function.
 * - `SpendingInsightsOutput`: The output type for the function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SpendingInsightsInputSchema = z.object({
  transactionHistory: z
    .string()
    .describe('A detailed transaction history of the user.'),
  budget: z.string().describe('The user defined budget for all categories.'),
});
export type SpendingInsightsInput = z.infer<typeof SpendingInsightsInputSchema>;

const SpendingInsightsOutputSchema = z.object({
  insights: z.string().describe('AI-generated insights on spending habits.'),
  savingsSuggestions: z
    .string()
    .describe('Personalized suggestions for potential savings.'),
  budgetOverruns: z
    .string()
    .describe('Areas where the user consistently exceeds their budget.'),
});
export type SpendingInsightsOutput = z.infer<typeof SpendingInsightsOutputSchema>;

export async function getSpendingInsights(input: SpendingInsightsInput): Promise<SpendingInsightsOutput> {
  return spendingInsightsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'spendingInsightsPrompt',
  input: {schema: SpendingInsightsInputSchema},
  output: {schema: SpendingInsightsOutputSchema},
  prompt: `You are a personal finance advisor. Analyze the user's transaction history and budget to provide personalized insights, savings suggestions, and identify budget overruns.

Transaction History:
{{{transactionHistory}}}

Budget:
{{{budget}}}

Provide insights on spending habits, personalized suggestions for potential savings, and areas where the user consistently exceeds their budget.
`,
});

const spendingInsightsFlow = ai.defineFlow(
  {
    name: 'spendingInsightsFlow',
    inputSchema: SpendingInsightsInputSchema,
    outputSchema: SpendingInsightsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
