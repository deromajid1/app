'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  suggestWebsiteCategories,
  type SuggestWebsiteCategoriesOutput,
} from '@/ai/flows/suggest-website-categories';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Loader2, Sparkles, Wand2 } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { useToast } from '@/hooks/use-toast';

const formSchema = z.object({
  url: z.string().url({ message: 'Please enter a valid URL.' }),
});

export default function AnalyzeForm() {
  const [result, setResult] = useState<SuggestWebsiteCategoriesOutput | null>(
    null
  );
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: { url: '' },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setResult(null);
    try {
      const aiResult = await suggestWebsiteCategories({ url: values.url });
      setResult(aiResult);
    } catch (error) {
      console.error('AI analysis failed:', error);
      toast({
        title: 'Analysis Failed',
        description: 'Could not analyze the website. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="space-y-6">
      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="flex flex-col sm:flex-row items-end gap-2"
        >
          <FormField
            control={form.control}
            name="url"
            render={({ field }) => (
              <FormItem className="w-full flex-1">
                <FormLabel>Website URL</FormLabel>
                <FormControl>
                  <Input placeholder="https://example.com" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <Button type="submit" disabled={isLoading} className="w-full sm:w-auto">
            {isLoading ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              <Wand2 className="mr-2 h-4 w-4" />
            )}
            Analyze
          </Button>
        </form>
      </Form>

      {result && (
        <div className="space-y-6 pt-6">
          <Separator />
          <h3 className="text-lg font-semibold flex items-center">
            <Sparkles className="mr-2 h-5 w-5 text-primary" /> AI Analysis Result
          </h3>
          <div className="space-y-1">
            <p className="text-sm font-medium">Suggested Categories:</p>
            <div className="flex gap-2 flex-wrap">
              {result.categories.map((category) => (
                <Badge key={category} variant="secondary">
                  {category}
                </Badge>
              ))}
            </div>
          </div>
          <div className="space-y-1">
            <p className="text-sm font-medium">Reasoning:</p>
            <p className="text-sm text-muted-foreground">{result.reasoning}</p>
          </div>
          <Button>Add to Block List</Button>
        </div>
      )}
    </div>
  );
}
