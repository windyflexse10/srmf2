'use server';
import { scanTarget, type ScanTargetInput, type ScanTargetOutput } from '@/ai/flows/scan-target';

export async function startScanAction(values: ScanTargetInput): Promise<{
    success: boolean;
    data?: ScanTargetOutput;
    error?: string;
}> {
  try {
    const result = await scanTarget({
      target: values.target,
      scanType: values.scanType,
      vulnerabilityHistory: values.vulnerabilityHistory,
    });
    return { success: true, data: result };
  } catch (error) {
    console.error('Error starting scan:', error);
    return { success: false, error: 'Failed to start scan. Please check the server logs and try again.' };
  }
}
