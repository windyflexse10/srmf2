'use client';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';
import { zodResolver } from '@hookform/resolvers/zod';
import { format } from 'date-fns';
import { CalendarIcon, Play, Clock, Loader2 } from 'lucide-react';
import { useForm } from 'react-hook-form';
import * as z from 'zod';
import { startScanAction } from '../actions';
import { useState } from 'react';
import { type Scan } from '@/lib/data';
import { type Vulnerability } from '@/lib/vulnerabilities';

const scanFormSchema = z.object({
  target: z.string().min(1, { message: 'Please enter a target.' }),
  scanType: z.enum(['Full', 'Quick', 'PCI DSS', 'Network', 'Web App']),
  scheduleDate: z.date().optional(),
});

interface NewScanFormProps {
  onScanStart: (scan: Scan) => void;
  onScanComplete: (scanId: string, vulnerabilities: Vulnerability[], scanLog: string) => void;
  vulnerabilityHistory: string[];
}


export function NewScanForm({ onScanStart, onScanComplete, vulnerabilityHistory }: NewScanFormProps) {
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();
  const form = useForm<z.infer<typeof scanFormSchema>>({
    resolver: zodResolver(scanFormSchema),
    defaultValues: {
      target: '',
      scanType: 'Quick',
    },
  });

  async function onSubmit(values: z.infer<typeof scanFormSchema>) {
    setIsLoading(true);
    
    const newScan: Scan = {
      id: `SCAN-${Math.floor(Math.random() * 1000)}`,
      target: values.target,
      type: values.scanType,
      status: 'Running',
      submitted: new Date().toISOString(),
      vulnerabilities: [], // Start with empty array
    };
    onScanStart(newScan);
    
    toast({
      title: 'Scan Initiated',
      description: `A ${values.scanType.toLowerCase()} scan for ${values.target} has started.`,
    });

    const response = await startScanAction({
      ...values,
      vulnerabilityHistory
    });
    setIsLoading(false);

    if (response.success && response.data) {
       onScanComplete(newScan.id, response.data.vulnerabilities, response.data.scanLog);
       toast({
        title: "Scan Completed",
        description: `Found ${response.data.vulnerabilities.length} vulnerabilities for ${values.target}. Log: ${response.data.scanLog}`,
      });
    } else {
       onScanComplete(newScan.id, [], 'Scan failed to produce a log.');
       toast({
        variant: 'destructive',
        title: 'Scan Failed',
        description: response.error || 'The scan could not be completed. Please check the logs.',
      });
    }
    
    form.reset();
  }
  
  function onSchedule(values: z.infer<typeof scanFormSchema>) {
    if (!values.scheduleDate) {
      form.setError('scheduleDate', { type: 'manual', message: 'Please select a date to schedule.' })
      return;
    }
    toast({
      title: 'Scan Scheduled',
      description: `A ${values.scanType.toLowerCase()} scan for ${values.target} has been scheduled for ${format(values.scheduleDate, "PPP")}.`,
    });
    form.reset();
  }

  return (
    <Form {...form}>
      <form className="space-y-6">
        <FormField
          control={form.control}
          name="target"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Target URL or IP</FormLabel>
              <FormControl>
                <Input placeholder="https://example.com" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="scanType"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Scan Type</FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger>
                    <SelectValue placeholder="Select a scan type" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  <SelectItem value="Quick">Quick Scan</SelectItem>
                  <SelectItem value="Full">Full Scan</SelectItem>
                  <SelectItem value="Web App">Web App Scan</SelectItem>
                  <SelectItem value="Network">Network Scan</SelectItem>
                  <SelectItem value="PCI DSS">PCI DSS Compliance</SelectItem>
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="scheduleDate"
          render={({ field }) => (
            <FormItem className="flex flex-col">
              <FormLabel>Schedule Scan (Optional)</FormLabel>
              <Popover>
                <PopoverTrigger asChild>
                  <FormControl>
                    <Button
                      variant={"outline"}
                      className={cn(
                        "w-full pl-3 text-left font-normal",
                        !field.value && "text-muted-foreground"
                      )}
                    >
                      {field.value ? (
                        format(field.value, "PPP")
                      ) : (
                        <span>Pick a date</span>
                      )}
                      <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                    </Button>
                  </FormControl>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar
                    mode="single"
                    selected={field.value}
                    onSelect={field.onChange}
                    disabled={(date) =>
                      date < new Date() || date < new Date("1900-01-01")
                    }
                    initialFocus
                  />
                </PopoverContent>
              </Popover>
              <FormMessage />
            </FormItem>
          )}
        />
        <div className="flex space-x-2">
            <Button onClick={form.handleSubmit(onSubmit)} className="w-full" disabled={isLoading}>
                {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Play className="mr-2 h-4 w-4" />}
                {isLoading ? 'Scanning...' : 'Start Scan Now'}
            </Button>
            <Button onClick={form.handleSubmit(onSchedule)} variant="secondary" className="w-full" disabled={isLoading}>
                <Clock className="mr-2 h-4 w-4" />
                Schedule
            </Button>
        </div>
      </form>
    </Form>
  );
}

    
