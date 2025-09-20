'use client'

import type { RiskAlert } from '@/lib/types'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import {
    Tooltip,
    TooltipContent,
    TooltipProvider,
    TooltipTrigger,
  } from "@/components/ui/tooltip"
import { cn } from '@/lib/utils'

type RiskHeatmapClientProps = {
  alerts: RiskAlert[]
}

const riskColors: { [key: string]: string } = {
  High: 'bg-destructive/70',
  Medium: 'bg-yellow-500/70',
  Low: 'bg-green-500/70',
}

type LocationRiskInfo = {
    risk: 'High' | 'Medium' | 'Low';
    component: string;
    description: string;
};

export function RiskHeatmapClient({ alerts }: RiskHeatmapClientProps) {
    const sourcingAlerts = alerts.filter(alert => 
        alert.affectedComponent.toLowerCase().includes('sourcing') || 
        alert.affectedComponent.toLowerCase().includes('manufacturing')
    );

    const locationRisks: { [key: string]: LocationRiskInfo } = sourcingAlerts.reduce((acc, alert) => {
        const location = alert.location;
        const currentRiskInfo = acc[location];
        
        const componentMatch = alert.affectedComponent.match(/\(([^)]+)\)/);
        const component = componentMatch ? componentMatch[1] : '';

        const riskPriority = { 'High': 3, 'Medium': 2, 'Low': 1 };

        if (!currentRiskInfo || riskPriority[alert.riskLevel] > riskPriority[currentRiskInfo.risk]) {
            acc[location] = { risk: alert.riskLevel, component, description: alert.description };
        }
        return acc;
    }, {} as { [key: string]: LocationRiskInfo });

    const locations = Object.keys(locationRisks);


  return (
    <Card className="flex-1 flex flex-col">
      <CardHeader>
        <CardTitle>Global Risk Heatmap</CardTitle>
        <CardDescription>AI-assessed risk by component sourcing location. Hover for details.</CardDescription>
      </CardHeader>
      <CardContent className="flex-1 grid place-content-center">
        <TooltipProvider>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-2 text-center text-xs">
            {locations.map(loc => {
                const riskInfo = locationRisks[loc];
                if (!riskInfo) return null;
                const riskLevel = riskInfo.risk;
                return (
                    <Tooltip key={loc}>
                        <TooltipTrigger>
                            <div
                                className={cn(
                                'p-2 rounded-md text-white font-semibold text-shadow-sm flex flex-col justify-center items-center min-h-[50px] cursor-default',
                                riskColors[riskLevel] || 'bg-muted-foreground/30'
                                )}
                            >
                                <span>{loc}</span>
                                {riskInfo.component && <span className="font-normal text-white/80">({riskInfo.component})</span>}
                            </div>
                        </TooltipTrigger>
                        <TooltipContent>
                            <p className="max-w-xs">{riskInfo.description}</p>
                        </TooltipContent>
                  </Tooltip>
                )
            })}
            </div>
        </TooltipProvider>
      </CardContent>
    </Card>
  )
}
