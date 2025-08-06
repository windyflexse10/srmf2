'use client';
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { zodResolver } from "@hookform/resolvers/zod";
import { PlusCircle } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import * as z from 'zod';
import { type Incident } from "@/lib/data";

const incidentSchema = z.object({
    title: z.string().min(1, 'Title is required'),
    description: z.string().min(1, 'Description is required'),
    priority: z.enum(['Low', 'Medium', 'High', 'Critical']),
    assignee: z.string().min(1, 'Assignee is required'),
});

type NewIncidentValues = Omit<Incident, 'id' | 'created' | 'status'>;
interface NewIncidentButtonProps {
    onIncidentAdd: (newIncident: NewIncidentValues) => void;
}

export function NewIncidentButton({ onIncidentAdd }: NewIncidentButtonProps) {
    const [isOpen, setIsOpen] = useState(false);
    const { toast } = useToast();
    const form = useForm<z.infer<typeof incidentSchema>>({
        resolver: zodResolver(incidentSchema),
        defaultValues: {
            title: '',
            description: '',
            priority: 'Medium',
            assignee: '',
        }
    });

    function onSubmit(values: z.infer<typeof incidentSchema>) {
        onIncidentAdd(values);
        toast({
            title: "Incident Created",
            description: `The incident "${values.title}" has been successfully created and assigned.`,
        });
        setIsOpen(false);
        form.reset();
    }
    
    return (
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
            <DialogTrigger asChild>
                <Button>
                    <PlusCircle className="mr-2 h-4 w-4" />
                    New Incident
                </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                    <DialogTitle>Create New Incident</DialogTitle>
                    <DialogDescription>
                        Fill in the details below to create a new incident ticket.
                    </DialogDescription>
                </DialogHeader>
                 <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 py-4">
                        <FormField control={form.control} name="title" render={({field}) => (
                            <FormItem>
                                <FormLabel>Title</FormLabel>
                                <FormControl><Input placeholder="e.g., SQL Injection in API" {...field} /></FormControl>
                                <FormMessage />
                            </FormItem>
                        )}/>
                        <FormField control={form.control} name="description" render={({field}) => (
                            <FormItem>
                                <FormLabel>Description</FormLabel>
                                <FormControl><Textarea placeholder="Provide a detailed description of the incident..." {...field} /></FormControl>
                                <FormMessage />
                            </FormItem>
                        )}/>
                         <div className="grid grid-cols-2 gap-4">
                             <FormField control={form.control} name="priority" render={({field}) => (
                                <FormItem>
                                    <FormLabel>Priority</FormLabel>
                                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                                        <FormControl><SelectTrigger><SelectValue/></SelectTrigger></FormControl>
                                        <SelectContent>
                                            <SelectItem value="Low">Low</SelectItem>
                                            <SelectItem value="Medium">Medium</SelectItem>
                                            <SelectItem value="High">High</SelectItem>
                                            <SelectItem value="Critical">Critical</SelectItem>
                                        </SelectContent>
                                    </Select>
                                    <FormMessage />
                                </FormItem>
                            )}/>
                            <FormField control={form.control} name="assignee" render={({field}) => (
                                <FormItem>
                                    <FormLabel>Assignee</FormLabel>
                                    <FormControl><Input placeholder="e.g., Alice Johnson" {...field} /></FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}/>
                        </div>
                        <Button type="submit" className="w-full">Create Incident</Button>
                    </form>
                </Form>
            </DialogContent>
        </Dialog>
    );
}
