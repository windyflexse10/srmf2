
'use client';

import { PageHeader } from "@/components/page-header";
import { History } from "lucide-react";
import { useEffect, useState } from "react";
import { type AuditLog, getAuditLogs } from "@/lib/audit";
import { useToast } from "@/hooks/use-toast";
import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { format } from "date-fns";

export default function AuditLogPage() {
    const [logs, setLogs] = useState<AuditLog[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const { toast } = useToast();

    useEffect(() => {
        async function fetchLogs() {
            setIsLoading(true);
            try {
                const fetchedLogs = await getAuditLogs();
                setLogs(fetchedLogs);
            } catch (error) {
                console.error("Error fetching audit logs:", error);
                toast({
                    variant: "destructive",
                    title: "Failed to load audit logs",
                    description: "There was a problem fetching the log list from the database.",
                });
            } finally {
                setIsLoading(false);
            }
        }
        fetchLogs();
    }, [toast]);

    return (
        <>
            <PageHeader
                title="Audit Log"
                description="Track all significant actions and events within the system."
                icon={History}
            />
             <Card>
                <CardContent className="pt-6">
                    {isLoading ? (
                        <div className="space-y-4">
                            <Skeleton className="h-10 w-full" />
                            <Skeleton className="h-10 w-full" />
                            <Skeleton className="h-10 w-full" />
                        </div>
                    ) : (
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>User</TableHead>
                                    <TableHead>Action</TableHead>
                                    <TableHead>Details</TableHead>
                                    <TableHead>Timestamp</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {logs.map((log) => (
                                    <TableRow key={log.id}>
                                        <TableCell>
                                            <div className="font-medium">{log.user.email}</div>
                                            <div className="text-xs text-muted-foreground">{log.user.id}</div>
                                        </TableCell>
                                        <TableCell>
                                            <span className="font-mono text-xs">{log.action}</span>
                                        </TableCell>
                                        <TableCell>{log.details}</TableCell>
                                        <TableCell>{format(new Date(log.timestamp), 'PPp')}</TableCell>
                                    </TableRow>
                                ))}
                                {logs.length === 0 && (
                                    <TableRow>
                                        <TableCell colSpan={4} className="h-24 text-center text-muted-foreground">
                                            No audit logs found.
                                        </TableCell>
                                    </TableRow>
                                )}
                            </TableBody>
                        </Table>
                    )}
                </CardContent>
            </Card>
        </>
    );
}
