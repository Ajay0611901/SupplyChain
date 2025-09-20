'use client'

import type { RiskAlert } from '@/lib/types'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { cn } from '@/lib/utils'

type RiskHeatmapClientProps = {
  alerts: RiskAlert[]
}

const riskColors: { [key: string]: string } = {
  High: 'bg-destructive/70',
  Medium: 'bg-yellow-500/70',
  Low: 'bg-green-500/70',
}

export function RiskHeatmapClient({ alerts }: RiskHeatmapClientProps) {
  const locations = [
    'Asia', 'Mexico', 'North America', 'Europe', 
    'South America', 'Africa', 'Australia', 'Middle East'
  ];

  const locationRisks: { [key: string]: string } = {};

  alerts.forEach(alert => {
    for (const location of locations) {
      if (alert.location.includes(location) || alert.affectedComponent.includes(location)) {
        if (!locationRisks[location] || alert.riskLevel === 'High') {
            locationRisks[location] = alert.riskLevel;
        } else if (locationRisks[location] !== 'High' && alert.riskLevel === 'Medium') {
            locationRisks[location] = 'Medium'
        }
      }
    }
  });


  return (
    <Card className="flex-1 flex flex-col">
      <CardHeader>
        <CardTitle>Global Risk Heatmap</CardTitle>
        <CardDescription>AI-assessed risk by region.</CardDescription>
      </CardHeader>
      <CardContent className="flex-1 flex flex-col justify-center">
        <div className="grid grid-cols-4 gap-2 text-center text-xs">
          {locations.map(loc => {
            const riskLevel = locationRisks[loc] || 'Low';
            return (
              <div
                key={loc}
                className={cn(
                  'p-2 rounded-md text-white font-semibold text-shadow-sm',
                   riskColors[riskLevel] || 'bg-muted-foreground/30'
                )}
              >
                {loc}
              </div>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}
