import { AppShell } from '@/components/layout/app-shell';
import { PageHeader } from '@/components/layout/page-header';
import { blockLists } from '@/lib/data';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Trash2 } from 'lucide-react';
import CreateBlockListDialog from '@/components/block-lists/create-block-list-dialog';

export default function BlockListsPage() {
  return (
    <AppShell>
      <PageHeader
        title="Block Lists"
        description="Manage your custom lists of distracting websites."
      >
        <CreateBlockListDialog />
      </PageHeader>
      <div className="p-4 sm:p-6 grid gap-6 md:grid-cols-2">
        {blockLists.map((list) => (
          <Card key={list.id}>
            <CardHeader>
              <CardTitle>{list.name}</CardTitle>
              <CardDescription>{list.description}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <h4 className="text-sm font-medium">Blocked Websites</h4>
              <div className="space-y-2">
                {list.websites.map((site) => (
                  <div
                    key={site.id}
                    className="flex items-center justify-between rounded-md border bg-card p-2"
                  >
                    <span className="text-sm font-mono">{site.url}</span>
                    <div className="flex items-center gap-2">
                      <Badge variant="destructive">Distracting</Badge>
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <Trash2 className="h-4 w-4" />
                        <span className="sr-only">Remove {site.url}</span>
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </AppShell>
  );
}
