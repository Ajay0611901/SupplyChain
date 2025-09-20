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
    const sourcingAlerts = alerts.filter(alert => 
        alert.affectedComponent.toLowerCase().includes('sourcing') || 
        alert.affectedComponent.toLowerCase().includes('manufacturing')
    );

    const locationRisks: { [key: string]: 'High' | 'Medium' | 'Low' } = sourcingAlerts.reduce((acc, alert) => {
        const location = alert.location;
        const currentRisk = acc[location];
        if (!currentRisk) {
            acc[location] = alert.riskLevel;
        } else if (alert.riskLevel === 'High') {
            acc[location] = 'High';
        } else if (alert.riskLevel === 'Medium' && currentRisk !== 'High') {
            acc[location] = 'Medium';
        }
        return acc;
    }, {} as { [key: string]: 'High' | 'Medium' | 'Low' });

    const locations = Object.keys(locationRisks);


  return (
    <Card className="flex-1 flex flex-col">
      <CardHeader>
        <CardTitle>Global Risk Heatmap</CardTitle>
        <CardDescription>AI-assessed risk by component sourcing location.</CardDescription>
      </CardHeader>
      <CardContent className="flex-1 grid place-content-center">
        <div className="grid grid-cols-2 md:grid-cols-3 gap-2 text-center text-xs">
          {locations.map(loc => {
            const riskLevel = locationRisks[loc] || 'Low';
            return (
              <div
                key={loc}
                className={cn(
                  'p-2 rounded-md text-white font-semibold text-shadow-sm',
                   riskColors[riskLevel] || 'bg-muted-foreground/30'
                )}
                title={`${loc} - ${riskLevel} Risk`}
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
