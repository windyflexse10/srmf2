import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { type Scan } from "@/lib/data";
import { cn } from "@/lib/utils";
import { format } from 'date-fns';

interface ScansTableProps {
    scans: Scan[];
}

const severityBadgeVariant = {
  Critical: 'destructive',
  High: 'destructive',
  Medium: 'secondary',
  Low: 'outline',
  Informational: 'outline',
} as const;


export function ScansTable({ scans }: ScansTableProps) {
    return (
        <Accordion type="single" collapsible className="w-full">
            {scans.map((scan) => (
                <AccordionItem value={scan.id} key={scan.id}>
                    <AccordionTrigger className="hover:no-underline">
                        <div className="flex w-full items-center text-sm">
                            <div className="flex-1 text-left font-medium">{scan.target}</div>
                            <div className="flex-1 text-left text-muted-foreground">{scan.type} Scan</div>
                            <div className="flex-1 text-left">
                                <Badge variant={scan.status === 'Completed' ? 'default' : 'secondary'} className={cn(
                                    'text-xs',
                                    scan.status === 'Completed' && 'bg-primary/20 text-primary border-primary/20',
                                    scan.status === 'Running' && 'bg-blue-500/20 text-blue-400 border-blue-500/20 animate-pulse',
                                    scan.status === 'Failed' && 'bg-red-500/20 text-red-400 border-red-500/20',
                                    scan.status === 'Scheduled' && 'bg-gray-500/20 text-gray-400 border-gray-500/20',
                                )}>
                                    {scan.status}
                                </Badge>
                            </div>
                            <div className="flex-1 text-right font-medium pr-4">{scan.vulnerabilities.length > 0 ? scan.vulnerabilities.length : '-'}</div>
                        </div>
                    </AccordionTrigger>
                    <AccordionContent>
                        <div className="pl-4 pr-4 pb-4">
                            {scan.vulnerabilities.length > 0 ? (
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead>Vulnerability</TableHead>
                                            <TableHead>Severity</TableHead>
                                            <TableHead className="text-right">Risk Score</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {scan.vulnerabilities.map((vuln, index) => (
                                            <TableRow key={`${scan.id}-vuln-${index}`}>
                                                <TableCell>
                                                    <div className="font-medium">{vuln.name}</div>
                                                    <div className="text-xs text-muted-foreground">{vuln.description}</div>
                                                </TableCell>
                                                <TableCell>
                                                    <Badge variant={severityBadgeVariant[vuln.severity]}>{vuln.severity}</Badge>
                                                </TableCell>
                                                <TableCell className="text-right font-mono">{vuln.riskScore?.toFixed(1)}</TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            ) : (
                                <div className="text-center text-sm text-muted-foreground py-4">
                                    No vulnerabilities found or scan has not completed.
                                </div>
                            )}
                        </div>
                    </AccordionContent>
                </AccordionItem>
            ))}
            {scans.length === 0 && (
                <div className="text-center text-sm text-muted-foreground py-8">
                    No scans found.
                </div>
            )}
        </Accordion>
    );
}
