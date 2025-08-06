
'use client';
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { zodResolver } from "@hookform/resolvers/zod";
import { PlusCircle } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import * as z from 'zod';
import { type NewAssetData } from "@/lib/assets";

const assetSchema = z.object({
    name: z.string().min(1, 'Asset name is required'),
    type: z.enum(['Domain', 'IP Address', 'CIDR Block', 'URL']),
    value: z.string().min(1, 'Value is required'),
});

interface NewAssetButtonProps {
    onAssetAdd: (newAsset: NewAssetData) => Promise<void>;
}

export function NewAssetButton({ onAssetAdd }: NewAssetButtonProps) {
    const [isOpen, setIsOpen] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    
    const form = useForm<z.infer<typeof assetSchema>>({
        resolver: zodResolver(assetSchema),
        defaultValues: {
            name: '',
            type: 'Domain',
            value: '',
        }
    });

    async function onSubmit(values: z.infer<typeof assetSchema>) {
        setIsSubmitting(true);
        await onAssetAdd(values);
        setIsSubmitting(false);
        setIsOpen(false);
        form.reset();
    }
    
    return (
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
            <DialogTrigger asChild>
                <Button>
                    <PlusCircle className="mr-2 h-4 w-4" />
                    New Asset
                </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                    <DialogTitle>Add New Asset</DialogTitle>
                    <DialogDescription>
                        Add a new target asset to your monitoring scope. This will be saved to your database.
                    </DialogDescription>
                </DialogHeader>
                 <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 py-4">
                        <FormField control={form.control} name="name" render={({field}) => (
                            <FormItem>
                                <FormLabel>Asset Name</FormLabel>
                                <FormControl><Input placeholder="e.g., Main Web Server" {...field} /></FormControl>
                                <FormMessage />
                            </FormItem>
                        )}/>
                        <FormField control={form.control} name="type" render={({field}) => (
                            <FormItem>
                                <FormLabel>Asset Type</FormLabel>
                                <Select onValueChange={field.onChange} defaultValue={field.value}>
                                    <FormControl><SelectTrigger><SelectValue/></SelectTrigger></FormControl>
                                    <SelectContent>
                                        <SelectItem value="Domain">Domain</SelectItem>
                                        <SelectItem value="IP Address">IP Address</SelectItem>
                                        <SelectItem value="CIDR Block">CIDR Block</SelectItem>
                                        <SelectItem value="URL">URL</SelectItem>
                                    </SelectContent>
                                </Select>
                                <FormMessage />
                            </FormItem>
                        )}/>
                        <FormField control={form.control} name="value" render={({field}) => (
                            <FormItem>
                                <FormLabel>Value</FormLabel>
                                <FormControl><Input placeholder="e.g., example.com or 192.168.1.1" {...field} /></FormControl>
                                <FormMessage />
                            </FormItem>
                        )}/>
                        
                        <Button type="submit" className="w-full" disabled={isSubmitting}>
                            {isSubmitting ? "Adding..." : "Add Asset"}
                        </Button>
                    </form>
                </Form>
            </DialogContent>
        </Dialog>
    );
}
