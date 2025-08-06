import { PageHeader } from '@/components/page-header';
import { FileSignature } from 'lucide-react';
import { PdfReportGenerator } from './_components/pdf-report-generator';

export default function ReportingPage() {
  return (
    <>
      <PageHeader
        title="PDF Report Generator"
        description="Generate a downloadable PDF report from an executive summary."
        icon={FileSignature}
      />
      <PdfReportGenerator />
    </>
  );
}
