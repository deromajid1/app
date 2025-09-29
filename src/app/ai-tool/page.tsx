import { AppShell } from '@/components/layout/app-shell';
import { PageHeader } from '@/components/layout/page-header';
import AnalyzeForm from '@/components/ai-tool/analyze-form';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

export default function AiToolPage() {
  return (
    <AppShell>
      <PageHeader
        title="AI Blocking Tool"
        description="Let AI analyze websites and suggest categories for blocking."
      />
      <div className="p-4 sm:p-6">
        <Card>
          <CardHeader>
            <CardTitle>Analyze a Website</CardTitle>
            <CardDescription>
              Enter a website URL below to get AI-powered categorization and
              blocking suggestions.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <AnalyzeForm />
          </CardContent>
        </Card>
      </div>
    </AppShell>
  );
}
