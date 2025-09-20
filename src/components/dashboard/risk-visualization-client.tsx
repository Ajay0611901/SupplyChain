'use client';

import * as React from 'react';
import type { RiskAlert } from '@/lib/types';
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from 'recharts';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from '@/components/ui/chart';

type RiskVisualizationClientProps = {
  alerts: RiskAlert[];
};

export function RiskVisualizationClient({
  alerts,
}: RiskVisualizationClientProps) {
  const chartData = React.useMemo(() => {
    return alerts.map((alert) => ({
      location: alert.location,
      impact: alert.estimatedImpactDays,
    }));
  }, [alerts]);

  const chartConfig = {
    impact: {
      label: 'Impact (Days)',
      color: 'hsl(var(--primary))',
    },
  } satisfies ChartConfig;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Disruption Impact</CardTitle>
        <CardDescription>
          Estimated delay in days by location.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-40 w-full">
          <BarChart accessibilityLayer data={chartData} margin={{ top: 0, right: 0, left: -20, bottom: -10 }}>
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="location"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              tickFormatter={(value) => value.slice(0, 3)}
            />
             <YAxis 
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              />
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent indicator="dashed" />}
            />
            <Bar dataKey="impact" fill="var(--color-impact)" radius={4} />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
