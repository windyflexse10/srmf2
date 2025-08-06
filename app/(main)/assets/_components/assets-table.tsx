import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { type Asset } from "@/lib/data";
import { format, formatDistanceToNow } from "date-fns";
import { MoreHorizontal, Play } from "lucide-react";

interface AssetsTableProps {
    assets: Asset[];
    // A simple prop to simulate RBAC for now. In a real app, this would come from a context.
    userRole?: 'admin' | 'auditor';
}

export function AssetsTable({ assets, userRole = 'admin' }: AssetsTableProps) {
    return (
        <Card>
            <CardContent className="pt-6">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Name</TableHead>
                            <TableHead>Type</TableHead>
                            <TableHead>Value</TableHead>
                            <TableHead>Last Scanned</TableHead>
                            <TableHead className="text-right"></TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {assets.map((asset) => (
                            <TableRow key={asset.id}>
                                <TableCell>
                                    <div className="font-medium">{asset.name}</div>
                                    <div className="text-xs text-muted-foreground">Added {formatDistanceToNow(new Date(asset.added), { addSuffix: true })}</div>
                                </TableCell>
                                <TableCell>
                                    <Badge variant="outline">{asset.type}</Badge>
                                </TableCell>
                                <TableCell>
                                    <code className="text-sm">{asset.value}</code>
                                </TableCell>
                                <TableCell>{asset.lastScanned ? format(new Date(asset.lastScanned), 'PPp') : 'Never'}</TableCell>
                                <TableCell className="text-right">
                                    {userRole === 'admin' && (
                                        <Button variant="ghost" size="sm">
                                            <Play className="mr-2 h-4 w-4" />
                                            Scan Now
                                        </Button>
                                    )}
                                </TableCell>
                            </TableRow>
                        ))}
                         {assets.length === 0 && (
                            <TableRow>
                                <TableCell colSpan={5} className="h-24 text-center text-muted-foreground">
                                    No assets found. Add one to get started.
                                </TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
    );
}
