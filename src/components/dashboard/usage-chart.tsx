'use client';

import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from 'recharts';
import { usageStats } from '@/lib/data';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from '@/components/ui/chart';

export default function UsageChart() {
  const chartData = usageStats.map((stat) => ({
    name: stat.websiteUrl.replace(/^(?:https?:\/\/)?(?:www\.)?/i, "").split('/')[0],
    duration: stat.blockedDuration,
  }));

  const chartConfig = {
    duration: {
      label: 'Duration (min)',
      color: 'hsl(var(--primary))',
    },
  } satisfies ChartConfig;

  return (
    <ChartContainer config={chartConfig} className="min-h-[200px] w-full">
      <BarChart accessibilityLayer data={chartData}>
        <CartesianGrid vertical={false} />
        <XAxis
          dataKey="name"
          tickLine={false}
          tickMargin={10}
          axisLine={false}
          tickFormatter={(value) => value.split('.')[0]}
        />
        <YAxis />
        <ChartTooltip
          cursor={false}
          content={<ChartTooltipContent indicator="dot" />}
        />
        <Bar dataKey="duration" fill="var(--color-duration)" radius={4} />
      </BarChart>
    </ChartContainer>
  );
}
