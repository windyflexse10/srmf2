'use server';
import { generatePdfReport, type GeneratePdfReportInput, type GeneratePdfReportOutput } from '@/ai/flows/generate-pdf-report';

export async function generatePdfReportAction(values: GeneratePdfReportInput): Promise<{
    success: boolean;
    data?: GeneratePdfReportOutput;
    error?: string;
}> {
  try {
    const result = await generatePdfReport({
      summaryText: values.summaryText,
    });
    return { success: true, data: result };
  } catch (error) {
    console.error('Error generating PDF report:', error);
    return { success: false, error: 'Failed to generate PDF. Please check the server logs and try again.' };
  }
}
