
'use client';

import { PageHeader } from "@/components/page-header";
import { Users } from "lucide-react";
import { ClientsTable } from "./_components/clients-table";
import { NewClientButton } from "./_components/client-form";
import { useEffect, useState } from "react";
import { type Client, type NewClientValues } from "./types";
import { getClients, addClient, deleteClient } from "@/lib/clients";
import { useToast } from "@/hooks/use-toast";
import { Skeleton } from "@/components/ui/skeleton";

export default function ClientsPage() {
    const [clients, setClients] = useState<Client[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const { toast } = useToast();

    useEffect(() => {
        async function fetchClients() {
            setIsLoading(true);
            try {
                const fetchedClients = await getClients();
                setClients(fetchedClients);
            } catch (error) {
                console.error("Error fetching clients:", error);
                toast({
                    variant: "destructive",
                    title: "Failed to load clients",
                    description: "There was a problem fetching the client list from the database.",
                });
            } finally {
                setIsLoading(false);
            }
        }
        fetchClients();
    }, [toast]);

    const handleAddClient = async (newClient: NewClientValues) => {
        try {
            await addClient(newClient);
            toast({
                title: 'Client Created',
                description: `The client "${newClient.name}" has been successfully created.`,
            });
            // Refetch clients to show the new one
            const fetchedClients = await getClients();
            setClients(fetchedClients);
        } catch (error) {
            console.error("Error adding client:", error);
            toast({
                variant: "destructive",
                title: "Failed to add client",
                description: (error as Error).message || "There was an error saving the client to the database.",
            });
        }
    };

    const handleDeleteClient = async (clientId: string) => {
        try {
            const clientToDelete = clients.find(c => c.id === clientId);
            if (!clientToDelete) return;

            await deleteClient(clientId, clientToDelete.name);
            toast({
                title: 'Client Deleted',
                description: 'The client has been successfully deleted.',
            });
            // Refetch clients to show the updated list
            setClients(clients.filter(client => client.id !== clientId));
        } catch (error) {
            console.error("Error deleting client:", error);
             toast({
                variant: "destructive",
                title: "Failed to delete client",
                description: (error as Error).message || "There was an error deleting the client from the database.",
            });
        }
    }

    return (
        <>
            <div className="flex items-center justify-between">
                <PageHeader
                    title="Client Management"
                    description="Administer client accounts, assets, and permissions."
                    icon={Users}
                />
                <NewClientButton onClientAdd={handleAddClient} />
            </div>
            {isLoading ? (
                <div className="space-y-4">
                    <Skeleton className="h-12 w-full" />
                    <Skeleton className="h-12 w-full" />
                    <Skeleton className="h-12 w-full" />
                </div>
            ) : (
               <ClientsTable clients={clients} onDeleteClient={handleDeleteClient} />
            )}
        </>
    );
}
