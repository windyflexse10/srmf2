
'use client';

import { PageHeader } from "@/components/page-header";
import { Target } from "lucide-react";
import { AssetsTable } from "./_components/assets-table";
import { NewAssetButton } from "./_components/new-asset-button";
import { type Asset } from "@/lib/data";
import { useEffect, useState } from "react";
import { getAssets, addAsset, type NewAssetData } from "@/lib/assets";
import { useToast } from "@/hooks/use-toast";
import { Skeleton } from "@/components/ui/skeleton";

export default function AssetsPage() {
    // In a real app, you would get the user's role from your authentication context.
    const userRole = 'admin'; // or 'auditor'

    const [assets, setAssets] = useState<Asset[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const { toast } = useToast();


    useEffect(() => {
        async function fetchAssets() {
            try {
                const fetchedAssets = await getAssets();
                setAssets(fetchedAssets);
            } catch (error) {
                console.error("Error fetching assets:", error);
                toast({
                    variant: "destructive",
                    title: "Failed to load assets",
                    description: "There was a problem fetching the asset list from the database.",
                });
            } finally {
                setIsLoading(false);
            }
        }
        fetchAssets();
    }, [toast]);


    const handleAddAsset = async (newAssetData: NewAssetData) => {
        try {
            // Add to firestore
            await addAsset(newAssetData);
            
            // Refetch the list to get the latest data
            setIsLoading(true);
            const fetchedAssets = await getAssets();
            setAssets(fetchedAssets);

             toast({
                title: "Asset Added",
                description: `The asset "${newAssetData.name}" has been successfully added.`,
            });
        } catch (error) {
            console.error("Error adding asset:", error);
            toast({
                variant: "destructive",
                title: "Failed to add asset",
                description: "There was an error saving the asset to the database.",
            });
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <>
            <div className="flex items-center justify-between">
                <PageHeader
                    title="Asset Management"
                    description="Define and manage the scope of your security scans."
                    icon={Target}
                />
                {userRole === 'admin' && <NewAssetButton onAssetAdd={handleAddAsset} />}
            </div>
             {isLoading ? (
                <div className="space-y-4">
                    <Skeleton className="h-12 w-full" />
                    <Skeleton className="h-12 w-full" />
                    <Skeleton className="h-12 w-full" />
                </div>
            ) : (
                <AssetsTable assets={assets} userRole={userRole} />
            )}
        </>
    );
}
