'use server';

/**
 * @fileOverview An AI agent to generate a concise executive summary of a vulnerability scan report.
 *
 * - generateExecutiveSummary - A function that handles the executive summary generation process.
 * - GenerateExecutiveSummaryInput - The input type for the generateExecutiveSummary function.
 * - GenerateExecutiveSummaryOutput - The return type for the generateExecutiveSummary function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import {googleAI} from '@genkit-ai/googleai';

const GenerateExecutiveSummaryInputSchema = z.object({
  reportText: z
    .string()
    .describe('The text of the vulnerability scan report.'),
  customInstructions: z
    .string()
    .optional()
    .describe('Optional instructions for customizing the executive summary.'),
});
export type GenerateExecutiveSummaryInput = z.infer<
  typeof GenerateExecutiveSummaryInputSchema
>;

const GenerateExecutiveSummaryOutputSchema = z.object({
  executiveSummary: z
    .string()
    .describe('A concise executive summary of the vulnerability scan report.'),
});
export type GenerateExecutiveSummaryOutput = z.infer<
  typeof GenerateExecutiveSummaryOutputSchema
>;

export async function generateExecutiveSummary(
  input: GenerateExecutiveSummaryInput
): Promise<GenerateExecutiveSummaryOutput> {
  return generateExecutiveSummaryFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateExecutiveSummaryPrompt',
  input: {schema: GenerateExecutiveSummaryInputSchema},
  output: {schema: GenerateExecutiveSummaryOutputSchema},
  model: googleAI.model('gemini-2.0-flash'),
  prompt: `You are an AI assistant that specializes in generating executive summaries for vulnerability scan reports.

  Given the following vulnerability scan report, please generate a concise and informative executive summary, highlighting the most critical vulnerabilities and recommended remediation steps.

  Report Text: {{{reportText}}}

  {{#if customInstructions}}
  Custom Instructions: {{{customInstructions}}}
  {{/if}}

  Executive Summary:
  `,
});

const generateExecutiveSummaryFlow = ai.defineFlow(
  {
    name: 'generateExecutiveSummaryFlow',
    inputSchema: GenerateExecutiveSummaryInputSchema,
    outputSchema: GenerateExecutiveSummaryOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
