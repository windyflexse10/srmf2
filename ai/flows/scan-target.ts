'use server';

/**
 * @fileOverview An AI agent to simulate a vulnerability scan on a target, with learning capabilities.
 *
 * - scanTarget - A function that handles the vulnerability scanning process.
 * - ScanTargetInput - The input type for the scanTarget function.
 * - ScanTargetOutput - The return type for the scanTarget function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import { googleAI } from '@genkit-ai/googleai';
import puppeteer from 'puppeteer';
import { VulnerabilitySchema } from '@/lib/vulnerabilities';

const ScanTargetInputSchema = z.object({
  target: z.string().describe('The target URL or IP address to scan.'),
  scanType: z.enum(['Full', 'Quick', 'PCI DSS', 'Network', 'Web App']).describe('The type of scan to perform.'),
  vulnerabilityHistory: z.array(z.string()).optional().describe('A list of descriptions of past vulnerabilities found on this or similar targets to provide context.'),
});
export type ScanTargetInput = z.infer<typeof ScanTargetInputSchema>;

const ScanTargetOutputSchema = z.object({
  vulnerabilities: z.array(VulnerabilitySchema).describe('An array of vulnerabilities found on the target.'),
  scanLog: z.string().describe('A log of the tools that were run during the scan.'),
});
export type ScanTargetOutput = z.infer<typeof ScanTargetOutputSchema>;

// Tool to fetch basic information from the URL using Puppeteer
const getTargetInfo = ai.defineTool(
  {
    name: 'getTargetInfo',
    description: 'Fetches basic web information from a target URL for initial reconnaissance. Good for web applications.',
    inputSchema: z.object({ target: z.string().url() }),
    outputSchema: z.object({
        title: z.string(),
        headers: z.record(z.string()),
        bodyExcerpt: z.string(),
    }),
  },
  async ({ target }) => {
    console.log(`Running Puppeteer for ${target}`);
    const browser = await puppeteer.launch({ headless: true, args: ['--no-sandbox'] });
    const page = await browser.newPage();
    try {
        const response = await page.goto(target, { waitUntil: 'networkidle0' });
        const title = await page.title();
        const headers = response?.headers() || {};
        const body = await page.content();
        await browser.close();
        const bodyExcerpt = body.substring(0, 2000);
        return { title, headers, bodyExcerpt };
    } catch (e: any) {
        console.error(`Puppeteer failed for ${target}: ${e.message}`);
        await browser.close();
        return { title: 'Error: Could not fetch URL', headers: {}, bodyExcerpt: e.message };
    }
  }
);

// STUB: Nmap Scan Tool
const nmapScan = ai.defineTool({
    name: 'nmapScan',
    description: 'Performs a network port scan using Nmap. Use this for network-level discovery on IPs or domains.',
    inputSchema: z.object({ target: z.string().describe('The target IP or domain.') }),
    outputSchema: z.string().describe('The raw output from the Nmap scan.'),
}, async ({ target }) => {
    // In a real implementation, you would execute the nmap command here.
    // e.g., const { stdout, stderr } = await exec(`nmap -sV -T4 ${target}`);
    console.log(`Simulating Nmap scan on ${target}`);
    return `
        Starting Nmap 7.92 ( https://nmap.org ) at 2024-07-26 10:00 PDT
        Nmap scan report for ${target}
        Host is up (0.042s latency).
        Not shown: 996 closed tcp ports (reset)
        PORT    STATE SERVICE  VERSION
        22/tcp  open  ssh      OpenSSH 8.2p1 Ubuntu 4ubuntu0.5 (Ubuntu Linux; protocol 2.0)
        80/tcp  open  http     Apache httpd 2.4.41 ((Ubuntu))
        443/tcp open  ssl/http Apache httpd 2.4.41 ((Ubuntu))
        3306/tcp open  mysql    MySQL 5.7.33-0ubuntu0.18.04.1
    `;
});

// STUB: Nikto Scan Tool
const niktoScan = ai.defineTool({
    name: 'niktoScan',
    description: 'Performs web server vulnerability scanning using Nikto. Use this for detailed web application scanning.',
    inputSchema: z.object({ target: z.string().url().describe('The target URL.') }),
    outputSchema: z.string().describe('The raw output from the Nikto scan.'),
}, async ({ target }) => {
    // In a real implementation, you would execute the nikto command here.
    // e.g., const { stdout, stderr } = await exec(`nikto -h ${target}`);
    console.log(`Simulating Nikto scan on ${target}`);
    return `
        - Nikto v2.1.6
        ---------------------------------------------------------------------------
        + Target IP:          192.0.2.1
        + Target Hostname:    ${new URL(target).hostname}
        + Target Port:        443
        ---------------------------------------------------------------------------
        + Server: Apache/2.4.41 (Ubuntu)
        + The anti-clickjacking X-Frame-Options header is not present.
        + The X-XSS-Protection header is not defined. This header can hint to the user agent to protect against some forms of XSS
        + The X-Content-Type-Options header is not set. This could allow the user agent to render the content of the site in a different fashion to the MIME type
        + No CGI directories found
    `;
});

export async function scanTarget(
  input: ScanTargetInput
): Promise<ScanTargetOutput> {
  return scanTargetFlow(input);
}

const prompt = ai.definePrompt({
  name: 'scanTargetPrompt',
  input: { schema: ScanTargetInputSchema },
  output: { schema: ScanTargetOutputSchema },
  model: googleAI.model('gemini-2.0-flash'),
  tools: [getTargetInfo, nmapScan, niktoScan],
  prompt: `You are an expert cybersecurity scanner that orchestrates a suite of tools to find vulnerabilities.
  
  Your task is to perform a simulated {{scanType}} scan on the target: {{target}}.

  Based on the scanType and the nature of the target, decide which of the available tools are most appropriate to use.
  - For a 'Network' scan, nmapScan is a good choice.
  - For a 'Web App' scan, getTargetInfo and niktoScan are good choices.
  - For a 'Full' scan, you should use multiple tools to be comprehensive.
  
  Analyze the combined output from the tools you choose to identify potential vulnerabilities.
  
  For each vulnerability, you must calculate a 'riskScore' from 0.0 to 10.0. A higher score means a higher risk.
  The score should be based on the 'severity' and other factors you can infer from the tool output. For example:
  - An outdated software version (like Apache 2.4.41) might have a higher score if it's a web-facing service.
  - Missing security headers like X-Frame-Options are vulnerabilities, but might have a lower score than potential RCE.
  - The presence of a known CVE should result in a high score.

  Provide detailed remediation steps for each vulnerability identified.

  {{#if vulnerabilityHistory}}
  LEARNING CONTEXT: This target has a history of the following vulnerabilities. Use this information to inform your scan. Look for recurring patterns, related weaknesses, or incomplete remediations.
  {{#each vulnerabilityHistory}}
  - {{{this}}}
  {{/each}}
  {{/if}}

  Return the results as a structured list of vulnerabilities and a log of which tools you decided to run. Do not invent CVEs unless they are real and relevant.
  `,
});

const scanTargetFlow = ai.defineFlow(
  {
    name: 'scanTargetFlow',
    inputSchema: ScanTargetInputSchema,
    outputSchema: ScanTargetOutputSchema,
  },
  async (input) => {
    console.log(`Starting scan for ${input.target} with type ${input.scanType}`);
    
    const { output } = await prompt(input);

    console.log(`Scan completed for ${input.target}. Found ${output?.vulnerabilities.length} vulnerabilities.`);
    return output!;
  }
);

    
