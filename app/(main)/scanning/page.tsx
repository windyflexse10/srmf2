'use client';

import { PageHeader } from '@/components/page-header';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ScanLine } from 'lucide-react';
import { NewScanForm } from './_components/new-scan-form';
import { ScansTable } from './_components/scans-table';
import { mockScans } from '@/lib/data';
import { useState } from 'react';
import { type Scan } from '@/lib/data';
import { type Vulnerability } from '@/lib/vulnerabilities';

export default function ScanningPage() {
  const [scans, setScans] = useState<Scan[]>(mockScans);

  // In a real app, you would get the user's role from your authentication context.
  const userRole = 'admin'; // or 'auditor'

  // This is a sample of vulnerability history that the "learning module" can use.
  // In a real app, you'd fetch this from a database for the specific target.
  const vulnerabilityHistory = [
    'Outdated Apache Version on web-server-03',
    'Cross-Site Scripting (XSS) in search results',
  ];

  const handleScanStart = (newScan: Scan) => {
    setScans(prevScans => [newScan, ...prevScans]);
  };

  const handleScanComplete = (scanId: string, vulnerabilities: Vulnerability[], scanLog: string) => {
    setScans(prevScans => 
      prevScans.map(scan => 
        scan.id === scanId 
          ? { ...scan, status: 'Completed', vulnerabilities, completed: new Date().toISOString() } 
          : scan
      )
    );
  };

  const ongoingScans = scans.filter(s => s.status === 'Running' || s.status === 'Scheduled');
  const completedScans = scans.filter(s => s.status === 'Completed' || s.status === 'Failed');
  
  return (
    <>
      <PageHeader
        title="Vulnerability Scanning"
        description="Initiate and manage vulnerability scans for your applications."
        icon={ScanLine}
      />
      <div className="grid gap-8 lg:grid-cols-3">
        {userRole === 'admin' && (
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle>New Scan</CardTitle>
                <CardDescription>Start a new vulnerability scan.</CardDescription>
              </Header>
              <CardContent>
                <NewScanForm 
                  onScanStart={handleScanStart} 
                  onScanComplete={handleScanComplete} 
                  vulnerabilityHistory={vulnerabilityHistory}
                />
              </CardContent>
            </Card>
          </div>
        )}
        <div className={userRole === 'admin' ? "lg:col-span-2" : "lg:col-span-3"}>
          <Tabs defaultValue="completed">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="ongoing">Ongoing & Scheduled</TabsTrigger>
              <TabsTrigger value="completed">Completed & Failed</TabsTrigger>
            </TabsList>
            <TabsContent value="ongoing">
              <Card>
                <CardHeader>
                  <CardTitle>Ongoing & Scheduled Scans</CardTitle>
                  <CardDescription>These are scans that are currently running or scheduled for the future.</CardDescription>
                </Header>
                <CardContent>
                  <ScansTable scans={ongoingScans} />
                </CardContent>
              </Card>
            </TabsContent>
            <TabsContent value="completed">
               <Card>
                <CardHeader>
                  <CardTitle>Completed Scans</CardTitle>
                  <CardDescription>Review results from previously completed scans.</CardDescription>
                </Header>
                <CardContent className="p-0">
                  <ScansTable scans={completedScans} />
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </>
  );
}
