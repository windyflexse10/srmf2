'use client';

import { PageHeader } from "@/components/page-header";
import { Bug } from "lucide-react";
import { IncidentsTable } from "./_components/incidents-table";
import { NewIncidentButton } from "./_components/new-incident-button";
import { useState } from "react";
import { mockIncidents, type Incident } from "@/lib/data";

export default function IncidentsPage() {
    // In a real app, you would get the user's role from your authentication context.
    const userRole = 'admin'; // or 'auditor'
    
    const [incidents, setIncidents] = useState<Incident[]>(mockIncidents);

    const handleAddIncident = (newIncident: Omit<Incident, 'id' | 'created' | 'status'>) => {
        const incidentToAdd: Incident = {
            id: `INC-${Math.floor(Math.random() * 1000)}`,
            created: new Date().toISOString(),
            status: 'Open',
            ...newIncident,
        };
        setIncidents(prevIncidents => [incidentToAdd, ...prevIncidents]);
    };


    return (
        <>
            <div className="flex items-center justify-between">
                <PageHeader
                    title="Incident Management"
                    description="Track and resolve security issues across your organization."
                    icon={Bug}
                />
                {userRole === 'admin' && <NewIncidentButton onIncidentAdd={handleAddIncident} />}
            </div>
            <IncidentsTable incidents={incidents} />
        </>
    );
}
