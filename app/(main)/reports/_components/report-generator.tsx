'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { generateReportAction } from '../actions';
import { Loader2, Sparkles } from 'lucide-react';
import { type GenerateExecutiveSummaryOutput } from '@/ai/flows/generate-executive-summary';

const reportSchema = z.object({
  reportText: z.string().min(50, 'Report text must be at least 50 characters.'),
  customInstructions: z.string().optional(),
});

export function ReportGenerator() {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<GenerateExecutiveSummaryOutput | null>(null);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof reportSchema>>({
    resolver: zodResolver(reportSchema),
    defaultValues: {
      reportText: '',
      customInstructions: '',
    },
  });

  async function onSubmit(values: z.infer<typeof reportSchema>) {
    setIsLoading(true);
    setResult(null);
    const response = await generateReportAction(values);
    setIsLoading(false);

    if (response.success && response.data) {
      setResult(response.data);
      toast({
        title: 'Summary Generated',
        description: 'The AI-powered executive summary has been successfully created.',
      });
    } else {
      toast({
        variant: 'destructive',
        title: 'Summary Generation Failed',
        description: response.error || 'An unexpected error occurred while generating the summary.',
      });
    }
  }

  return (
    <div className="grid gap-8 md:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>Input Data</CardTitle>
          <CardDescription>Provide the vulnerability report text and any custom instructions.</CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="reportText"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Vulnerability Scan Report</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="Paste the full text of the vulnerability scan report here..."
                        className="min-h-[300px]"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="customInstructions"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Custom Instructions (Optional)</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., Focus on PCI DSS compliance issues" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={isLoading} className="w-full">
                {isLoading ? (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                  <Sparkles className="mr-2 h-4 w-4" />
                )}
                Generate Summary
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Executive Summary</CardTitle>
          <CardDescription>The AI-generated summary will appear here.</CardDescription>
        </CardHeader>
        <CardContent>
          {isLoading && (
            <div className="flex items-center justify-center min-h-[300px]">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
          )}
          {result && (
            <div className="prose prose-invert prose-sm max-w-none rounded-md border bg-muted/50 p-4">
              <p>{result.executiveSummary}</p>
            </div>
          )}
          {!isLoading && !result && (
            <div className="flex items-center justify-center text-sm text-muted-foreground min-h-[300px] rounded-md border border-dashed">
              <p>Your generated report will be displayed here.</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
