import Link from 'next/link';
import { notFound } from 'next/navigation';
import { PageHeader } from '@/components/page-header';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { mockIncidents } from '@/lib/data';
import { cn } from '@/lib/utils';
import { format, formatDistanceToNow } from 'date-fns';
import { ArrowLeft, Bug, Calendar, User, Shield } from 'lucide-react';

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

export default function IncidentDetailPage({ params }: { params: { id: string } }) {
  const incident = mockIncidents.find((i) => i.id === params.id);

  if (!incident) {
    notFound();
  }

  return (
    <>
      <div className="flex items-start justify-between">
        <PageHeader title={incident.id} description={incident.title} icon={Bug} />
         <Button variant="outline" asChild>
            <Link href="/incidents">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Incidents
            </Link>
        </Button>
      </div>
      <div className="grid gap-6 md:grid-cols-3">
        <div className="md:col-span-2">
            <Card>
                <CardHeader>
                    <CardTitle>Incident Details</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-sm text-foreground">{incident.description}</p>
                </CardContent>
                 <CardFooter>
                    <p className="text-xs text-muted-foreground">
                        Reported {formatDistanceToNow(new Date(incident.created), { addSuffix: true })}
                    </p>
                </CardFooter>
            </Card>
        </div>
        <div className="md:col-span-1">
            <Card>
                <CardHeader>
                    <CardTitle>Metadata</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="flex items-center">
                        <span className="text-sm font-semibold w-24">Status</span>
                        <Badge variant={statusBadgeVariant[incident.status]} className={cn(
                            'text-xs',
                            incident.status === 'In Progress' && 'bg-blue-500/20 text-blue-400 border-blue-500/20',
                            incident.status === 'Resolved' && 'bg-primary/20 text-primary border-primary/20',
                         )}>
                            {incident.status}
                        </Badge>
                    </div>
                     <div className="flex items-center">
                        <span className="text-sm font-semibold w-24">Priority</span>
                        <Badge variant={priorityBadgeVariant[incident.priority]} className="text-xs">
                            {incident.priority}
                        </Badge>
                    </div>
                     <div className="flex items-center">
                        <User className="mr-2 h-4 w-4 text-muted-foreground"/>
                        <span className="text-sm font-semibold w-20">Assignee</span>
                        <span className="text-sm text-foreground">{incident.assignee}</span>
                    </div>
                     <div className="flex items-center">
                        <Calendar className="mr-2 h-4 w-4 text-muted-foreground"/>
                        <span className="text-sm font-semibold w-20">Created</span>
                        <span className="text-sm text-foreground">{format(new Date(incident.created), 'PPp')}</span>
                    </div>
                </CardContent>
            </Card>
        </div>
      </div>
    </>
  );
}
