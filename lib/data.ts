import { type Vulnerability } from "./vulnerabilities";

export type Incident = {
  id: string;
  title: string;
  status: 'Open' | 'In Progress' | 'Resolved' | 'Closed';
  priority: 'Low' | 'Medium' | 'High' | 'Critical';
  created: string;
  assignee: string;
  description: string;
};

export type Scan = {
  id: string;
  target: string;
  type: 'Full' | 'Quick' | 'PCI DSS' | 'Network' | 'Web App';
  status: 'Completed' | 'Running' | 'Scheduled' | 'Failed';
  submitted: string;
  completed?: string;
  vulnerabilities: Vulnerability[];
};

export type Asset = {
  id: string;
  name: string;
  type: 'Domain' | 'IP Address' | 'CIDR Block' | 'URL';
  value: string;
  added: string;
  lastScanned?: string;
};

export const mockIncidents: Incident[] = [
  {
    id: 'INC-001',
    title: 'SQL Injection Vulnerability in login.php',
    status: 'Open',
    priority: 'Critical',
    created: '2024-07-20T14:48:00.000Z',
    assignee: 'Alice Johnson',
    description: 'A critical SQL injection vulnerability was found in the user login form. Immediate patching required.',
  },
  {
    id: 'INC-002',
    title: 'Cross-Site Scripting (XSS) in search results',
    status: 'In Progress',
    priority: 'High',
    created: '2024-07-19T10:22:00.000Z',
    assignee: 'Bob Williams',
    description: 'The search functionality is vulnerable to reflected XSS, allowing attackers to execute arbitrary scripts.',
  },
  {
    id: 'INC-003',
    title: 'Outdated Apache Version on web-server-03',
    status: 'Open',
    priority: 'Medium',
    created: '2024-07-19T09:05:00.000Z',
    assignee: 'Charlie Brown',
    description: 'The Apache server is running version 2.4.41, which has known vulnerabilities. It should be updated to the latest version.',
  },
  {
    id: 'INC-004',
    title: 'Weak Password Policy for Admin Accounts',
    status: 'Resolved',
    priority: 'High',
    created: '2024-07-15T11:00:00.000Z',
    assignee: 'Alice Johnson',
    description: 'Admin accounts do not require multi-factor authentication. This has been resolved by enforcing MFA for all privileged accounts.',
  },
  {
    id: 'INC-005',
    title: 'Information Disclosure via .git folder',
    status: 'Closed',
    priority: 'Low',
    created: '2024-07-12T16:30:00.000Z',
    assignee: 'David Clark',
    description: 'The .git folder was publicly accessible on api.example.com. Access has been blocked.',
  },
];

export const mockScans: Scan[] = [
  {
    id: 'SCAN-101',
    target: 'webapp.example.com',
    type: 'Full',
    status: 'Completed',
    submitted: '2024-07-21T08:00:00.000Z',
    completed: '2024-07-21T12:30:00.000Z',
    vulnerabilities: [
        {
            cveId: 'CVE-2021-41773',
            name: 'Apache Path Traversal',
            description: 'A path traversal vulnerability was found in Apache HTTP Server 2.4.49.',
            severity: 'High',
            riskScore: 8.5,
            remediation: 'Upgrade to Apache HTTP Server 2.4.51 or later.',
        },
        {
            name: 'Missing X-Frame-Options Header',
            description: 'The anti-clickjacking X-Frame-Options header is not present.',
            severity: 'Medium',
            riskScore: 5.0,
            remediation: 'Set the X-Frame-Options header to "SAMEORIGIN" or "DENY".',
        }
    ],
  },
  {
    id: 'SCAN-102',
    target: 'api.example.com',
    type: 'Quick',
    status: 'Running',
    submitted: '2024-07-22T10:00:00.000Z',
    vulnerabilities: [],
  },
  {
    id: 'SCAN-103',
    target: 'staging.example.com',
    type: 'Full',
    status: 'Scheduled',
    submitted: '2024-07-23T09:00:00.000Z',
    vulnerabilities: [],
  },
  {
    id: 'SCAN-104',
    target: 'legacy.example.com',
    type: 'Full',
    status: 'Failed',
    submitted: '2024-07-20T11:00:00.000Z',
    vulnerabilities: [],
  },
  {
    id: 'SCAN-105',
    target: 'payment.example.com',
    type: 'PCI DSS',
    status: 'Completed',
    submitted: '2024-07-18T14:00:00.000Z',
    completed: '2024-07-18T18:00:00.000Z',
    vulnerabilities: [
         {
            name: 'Weak SSL/TLS Ciphers',
            description: 'The server supports weak SSL/TLS ciphers that are vulnerable to attack.',
            severity: 'High',
            riskScore: 7.5,
            remediation: 'Disable weak ciphers and enable strong ciphers like TLS 1.3.',
        }
    ],
  },
];
