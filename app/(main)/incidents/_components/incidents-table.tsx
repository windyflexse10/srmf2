import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { type Incident } from "@/lib/data";
import { cn } from "@/lib/utils";
import { format } from "date-fns";
import { ArrowRight } from "lucide-react";

const priorityBadgeVariant = {
  Critical: 'destructive',
  High: 'destructive',
  Medium: 'secondary',
  Low: 'outline',
} as const;

const statusBadgeVariant = {
    Open: 'destructive',
    'In Progress': 'secondary',
    Resolved: 'default',
    Closed: 'outline',
} as const;

interface IncidentsTableProps {
    incidents: Incident[];
}

export function IncidentsTable({ incidents }: IncidentsTableProps) {
    return (
        <Card>
            <CardContent className="pt-6">
                 <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Incident</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead>Priority</TableHead>
                            <TableHead>Created</TableHead>
                            <TableHead>Assignee</TableHead>
                            <TableHead className="text-right"></TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {incidents.map((incident) => (
                            <TableRow key={incident.id}>
                                <TableCell>
                                    <div className="font-medium">{incident.title}</div>
                                    <div className="text-xs text-muted-foreground">{incident.id}</div>
                                </TableCell>
                                <TableCell>
                                     <Badge variant={statusBadgeVariant[incident.status]} className={cn(
                                        'text-xs',
                                        incident.status === 'In Progress' && 'bg-blue-500/20 text-blue-400 border-blue-500/20',
                                        incident.status === 'Resolved' && 'bg-primary/20 text-primary border-primary/20',
                                     )}>
                                        {incident.status}
                                    </Badge>
                                </TableCell>
                                <TableCell>
                                    <Badge variant={priorityBadgeVariant[incident.priority]} className="text-xs">
                                        {incident.priority}
                                    </Badge>
                                </TableCell>
                                <TableCell>{format(new Date(incident.created), 'PP')}</TableCell>
                                <TableCell>{incident.assignee}</TableCell>
                                <TableCell className="text-right">
                                    <Button asChild variant="ghost" size="icon">
                                        <Link href={`/incidents/${incident.id}`}>
                                            <ArrowRight className="h-4 w-4" />
                                            <span className="sr-only">View Incident</span>
                                        </Link>
                                    </Button>
                                </TableCell>
                            </TableRow>
                        ))}
                         {incidents.length === 0 && (
                            <TableRow>
                                <TableCell colSpan={6} className="h-24 text-center text-muted-foreground">
                                    No incidents found.
                                </TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
    );
}
