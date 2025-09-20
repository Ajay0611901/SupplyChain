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

    const locationRisks: { [key: string]: { risk: 'High' | 'Medium' | 'Low', component: string } } = sourcingAlerts.reduce((acc, alert) => {
        const location = alert.location;
        const currentRisk = acc[location]?.risk;
        
        const componentMatch = alert.affectedComponent.match(/\(([^)]+)\)/);
        const component = componentMatch ? componentMatch[1] : '';

        if (!currentRisk) {
            acc[location] = { risk: alert.riskLevel, component };
        } else if (alert.riskLevel === 'High') {
            acc[location] = { risk: 'High', component };
        } else if (alert.riskLevel === 'Medium' && currentRisk !== 'High') {
            acc[location] = { risk: 'Medium', component };
        }
        return acc;
    }, {} as { [key: string]: { risk: 'High' | 'Medium' | 'Low', component: string } });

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
            const riskInfo = locationRisks[loc];
            if (!riskInfo) return null;
            const riskLevel = riskInfo.risk;
            return (
              <div
                key={loc}
                className={cn(
                  'p-2 rounded-md text-white font-semibold text-shadow-sm flex flex-col justify-center items-center min-h-[50px]',
                   riskColors[riskLevel] || 'bg-muted-foreground/30'
                )}
                title={`${loc} - ${riskLevel} Risk`}
              >
                <span>{loc}</span>
                {riskInfo.component && <span className="font-normal opacity-80 text-white/90">({riskInfo.component})</span>}
              </div>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}
