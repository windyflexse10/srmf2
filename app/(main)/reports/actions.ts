'use server';
import { generateExecutiveSummary, type GenerateExecutiveSummaryInput, type GenerateExecutiveSummaryOutput } from '@/ai/flows/generate-executive-summary';

export async function generateReportAction(values: GenerateExecutiveSummaryInput): Promise<{
    success: boolean;
    data?: GenerateExecutiveSummaryOutput;
    error?: string;
}> {
  try {
    const result = await generateExecutiveSummary({
      reportText: values.reportText,
      customInstructions: values.customInstructions || '',
    });
    return { success: true, data: result };
  } catch (error) {
    console.error('Error generating executive summary:', error);
    return { success: false, error: 'Failed to generate summary. Please check the server logs and try again.' };
  }
}
