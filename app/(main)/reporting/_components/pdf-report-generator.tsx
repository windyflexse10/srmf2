'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { generatePdfReportAction } from '../actions';
import { Loader2, FileText, Download } from 'lucide-react';
import { type GeneratePdfReportOutput } from '@/ai/flows/generate-pdf-report';

const reportSchema = z.object({
  summaryText: z.string().min(50, 'Summary text must be at least 50 characters.'),
});

export function PdfReportGenerator() {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<GeneratePdfReportOutput | null>(null);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof reportSchema>>({
    resolver: zodResolver(reportSchema),
    defaultValues: {
      summaryText: '',
    },
  });

  async function onSubmit(values: z.infer<typeof reportSchema>) {
    setIsLoading(true);
    setResult(null);
    const response = await generatePdfReportAction(values);
    setIsLoading(false);

    if (response.success && response.data) {
      setResult(response.data);
      toast({
        title: 'Report Generated',
        description: 'The PDF report has been successfully created and is ready for download.',
      });
    } else {
      toast({
        variant: 'destructive',
        title: 'PDF Generation Failed',
        description: response.error || 'An unexpected error occurred while generating the PDF.',
      });
    }
  }

  return (
    <div className="grid gap-8 md:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>Input Summary</CardTitle>
          <CardDescription>Provide the executive summary to generate a PDF report.</CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="summaryText"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Executive Summary</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="Paste the executive summary text here..."
                        className="min-h-[300px]"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={isLoading} className="w-full">
                {isLoading ? (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                  <FileText className="mr-2 h-4 w-4" />
                )}
                Generate PDF Report
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Generated Report</CardTitle>
          <CardDescription>The generated PDF will appear below.</CardDescription>
        </CardHeader>
        <CardContent>
          {isLoading && (
            <div className="flex items-center justify-center min-h-[400px]">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
          )}
          {result && (
            <div>
                 <Button asChild>
                    <a href={result.pdfDataUri} download="Vulnerability-Report.pdf">
                        <Download className="mr-2 h-4 w-4" />
                        Download PDF
                    </a>
                </Button>
                <iframe src={result.pdfDataUri} className="w-full h-[500px] mt-4 rounded-md border" />
            </div>
          )}
          {!isLoading && !result && (
            <div className="flex items-center justify-center text-sm text-muted-foreground min-h-[400px] rounded-md border border-dashed">
              <p>Your generated PDF report will be displayed here.</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
