'use client';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Loader2, Sparkles } from 'lucide-react';
import { explainBlockingRecommendation } from '@/ai/flows/explain-blocking-recommendations';
import { usageStats } from '@/lib/data';
import { useToast } from '@/hooks/use-toast';

export default function Recommendations() {
  const [loadingStates, setLoadingStates] = useState<Record<string, boolean>>(
    {}
  );
  const [explanations, setExplanations] = useState<Record<string, string>>({});
  const { toast } = useToast();

  const handleExplain = async (websiteUrl: string) => {
    setLoadingStates((prev) => ({ ...prev, [websiteUrl]: true }));
    try {
      const result = await explainBlockingRecommendation({
        websiteUrl,
        usageDescription:
          'User reports getting distracted by this website during work hours.',
      });
      setExplanations((prev) => ({ ...prev, [websiteUrl]: result.reasoning }));
    } catch (error) {
      console.error('Error fetching explanation:', error);
      toast({
        title: 'Error',
        description: 'Could not fetch AI explanation.',
        variant: 'destructive',
      });
    } finally {
      setLoadingStates((prev) => ({ ...prev, [websiteUrl]: false }));
    }
  };

  return (
    <Accordion type="single" collapsible className="w-full">
      {usageStats.slice(0, 3).map((stat) => (
        <AccordionItem value={stat.websiteUrl} key={stat.websiteUrl}>
          <AccordionTrigger className="text-sm font-medium">
            {stat.websiteUrl}
          </AccordionTrigger>
          <AccordionContent className="space-y-4 pt-2">
            {explanations[stat.websiteUrl] ? (
              <p className="text-sm text-muted-foreground">
                {explanations[stat.websiteUrl]}
              </p>
            ) : (
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleExplain(stat.websiteUrl)}
                disabled={loadingStates[stat.websiteUrl]}
              >
                {loadingStates[stat.websiteUrl] ? (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                  <Sparkles className="mr-2 h-4 w-4" />
                )}
                Why is this blocked?
              </Button>
            )}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
