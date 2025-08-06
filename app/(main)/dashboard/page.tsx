
'use client';

import Link from 'next/link';
import { PageHeader } from '@/components/page-header';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Activity, AlertTriangle, Bug, LayoutDashboard, ShieldCheck } from 'lucide-react';
import { mockIncidents, mockScans } from '@/lib/data';
import { ThreatsChart } from './_components/threats-chart';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { formatDistanceToNow } from 'date-fns';
import { useState } from 'react';

const priorityBadgeVariant = {
  Critical: 'destructive',
  High: 'destructive',
  Medium: 'secondary',
  Low: 'outline',
} as const;

export default function DashboardPage() {
  const [incidents, setIncidents] = useState(mockIncidents);
  const [scans, setScans] = useState(mockScans);

  const highPriorityIncidents = incidents.filter(inc => inc.priority === 'Critical' || inc.priority === 'High').slice(0, 5);
  const recentScans = scans.slice(0, 5);
  const activeIncidents = incidents.filter(i => i.status === 'Open' || i.status === 'In Progress').length;
  const criticalIncidents = incidents.filter(i => i.priority === 'Critical').length;
  const totalVulnerabilities = scans.reduce((acc, s) => acc + s.vulnerabilities, 0);


  return (
    <>
      <PageHeader
        title="Dashboard"
        description="Real-time threat monitoring and security status at a glance."
        icon={LayoutDashboard}
      />
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Security Score</CardTitle>
            <ShieldCheck className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-primary">8.2/10</div>
            <p className="text-xs text-muted-foreground">+2.1% from last month</p>
          </CardContent>
        </Card>
        <Card className="hover:bg-card/60 transition-colors">
          <Link href="/incidents">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Incidents</CardTitle>
              <Bug className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{activeIncidents}</div>
              <p className="text-xs text-muted-foreground">{criticalIncidents} critical severity</p>
            </CardContent>
          </Link>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Vulnerabilities</CardTitle>
            <AlertTriangle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalVulnerabilities}</div>
            <p className="text-xs text-muted-foreground">from last 7 days</p>
          </CardContent>
        </Card>
        <Card className="hover:bg-card/60 transition-colors">
           <Link href="/scanning">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Scans This Week</CardTitle>
                <Activity className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{scans.length}</div>
                <p className="text-xs text-muted-foreground">2 running, 1 scheduled</p>
              </CardContent>
           </Link>
        </Card>
      </div>
      <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-7">
        <Card className="lg:col-span-4">
          <CardHeader>
            <CardTitle>Threats Overview</CardTitle>
          </CardHeader>
          <CardContent className="pl-2">
            <ThreatsChart />
          </CardContent>
        </Card>
        <Card className="lg:col-span-3">
          <CardHeader>
            <CardTitle>High-Priority Incidents</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {highPriorityIncidents.map((incident) => (
                <div key={incident.id} className="flex items-center">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-muted">
                    <Bug className="h-4 w-4 text-muted-foreground" />
                  </div>
                  <div className="ml-4 flex-1 space-y-1">
                    <p className="text-sm font-medium leading-none">
                      <Link href={`/incidents/${incident.id}`} className="hover:underline">{incident.title}</Link>
                    </p>
                    <p className="text-xs text-muted-foreground">{incident.id} &middot; {formatDistanceToNow(new Date(incident.created), { addSuffix: true })}</p>
                  </div>
                  <Badge variant={priorityBadgeVariant[incident.priority]}>{incident.priority}</Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
      <Card className="mt-6">
        <CardHeader>
          <CardTitle>Recent Scans</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Target</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Vulnerabilities</TableHead>
                <TableHead className="text-right">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {recentScans.map(scan => (
                <TableRow key={scan.id}>
                  <TableCell className="font-medium">{scan.target}</TableCell>
                  <TableCell>{scan.type}</TableCell>
                  <TableCell>
                    <Badge variant={scan.status === 'Completed' ? 'default' : 'secondary'} className={cn(
                      scan.status === 'Completed' && 'bg-primary/20 text-primary border-primary/20',
                      scan.status === 'Running' && 'bg-blue-500/20 text-blue-400 border-blue-500/20',
                      scan.status === 'Failed' && 'bg-red-500/20 text-red-400 border-red-500/20'
                    )}>
                      {scan.status}
                    </Badge>
                  </TableCell>
                  <TableCell>{scan.vulnerabilities}</TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="sm" asChild>
                      <Link href="/scanning">View Details</Link>
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </>
  );
}
