import { z } from 'zod';

export const VulnerabilitySchema = z.object({
  cveId: z.string().optional().describe('The CVE ID of the vulnerability, if available (e.g., CVE-2021-44228).'),
  name: z.string().describe('The name of the vulnerability.'),
  description: z.string().describe('A brief description of the vulnerability.'),
  severity: z.enum(['Critical', 'High', 'Medium', 'Low', 'Informational']).describe('The severity of the vulnerability.'),
  riskScore: z.number().min(0).max(10).optional().describe('The calculated risk score from 0.0 to 10.0.'),
  remediation: z.string().describe('The recommended remediation steps.'),
});

export type Vulnerability = z.infer<typeof VulnerabilitySchema>;
