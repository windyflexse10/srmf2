import { PageHeader } from '@/components/page-header';
import { FileText } from 'lucide-react';
import { ReportGenerator } from './_components/report-generator';

export default function ReportsPage() {
  return (
    <>
      <PageHeader
        title="AI Summary Generator"
        description="Paste a vulnerability scan report to generate an AI-powered executive summary."
        icon={FileText}
      />
      <ReportGenerator />
    </>
  );
}
