'use server';

/**
 * @fileOverview An AI agent to generate a PDF report from an executive summary.
 *
 * - generatePdfReport - A function that handles the PDF report generation process.
 * - GeneratePdfReportInput - The input type for the generatePdfReport function.
 * - GeneratePdfReportOutput - The return type for the generatePdfReport function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import puppeteer from 'puppeteer';

const GeneratePdfReportInputSchema = z.object({
  summaryText: z.string().describe('The executive summary text.'),
});
export type GeneratePdfReportInput = z.infer<
  typeof GeneratePdfReportInputSchema
>;

const GeneratePdfReportOutputSchema = z.object({
  pdfDataUri: z
    .string()
    .describe('The generated PDF report as a data URI.'),
});
export type GeneratePdfReportOutput = z.infer<
  typeof GeneratePdfReportOutputSchema
>;

export async function generatePdfReport(
  input: GeneratePdfReportInput
): Promise<GeneratePdfReportOutput> {
  return generatePdfReportFlow(input);
}

const generatePdfReportFlow = ai.defineFlow(
  {
    name: 'generatePdfReportFlow',
    inputSchema: GeneratePdfReportInputSchema,
    outputSchema: GeneratePdfReportOutputSchema,
  },
  async (input) => {
    const browser = await puppeteer.launch({ headless: true, args: ['--no-sandbox'] });
    const page = await browser.newPage();
    const htmlContent = `
      <html>
        <head>
          <style>
            body { font-family: sans-serif; margin: 40px; }
            h1 { color: #178582; }
            p { white-space: pre-wrap; }
          </style>
        </head>
        <body>
          <h1>Vulnerability Assessment Report</h1>
          <h2>Executive Summary</h2>
          <p>${input.summaryText}</p>
        </body>
      </html>
    `;
    await page.setContent(htmlContent, { waitUntil: 'networkidle0' });
    const pdfBuffer = await page.pdf({ format: 'A4', printBackground: true });
    await browser.close();

    const pdfDataUri = `data:application/pdf;base64,${pdfBuffer.toString(
      'base64'
    )}`;

    return {
      pdfDataUri,
    };
  }
);
