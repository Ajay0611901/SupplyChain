import { getRiskPredictions } from '@/ai/supply-chain-ai/risk-prediction';
import type { RiskAlert } from '@/lib/types';
import { StatCard } from '@/components/dashboard/stat-card';
import { RiskAlertsClient } from '@/components/dashboard/risk-alerts-client';
import { RiskVisualizationClient } from '@/components/dashboard/risk-visualization-client';
import { RiskHeatmapClient } from '@/components/dashboard/risk-heatmap-client';

import {
  AlertTriangle,
  ShieldCheck,
  Package,
  Clock,
} from 'lucide-react';

export default async function DashboardPage() {
  const supplyChainDescription =
    'A global electronics company sourcing components from Asia, assembling in Mexico, and selling in North America and Europe.';
  const riskData = await getRiskPredictions({ supplyChainDescription });

  const alerts = riskData.alerts || [];

  const highRiskCount = alerts.filter(
    (alert: RiskAlert) => alert.riskLevel === 'High'
  ).length;
  const mediumRiskCount = alerts.filter(
    (alert: RiskAlert) => alert.riskLevel === 'Medium'
  ).length;
  const totalShipments = 48; // Mock data
  const averageDelay =
    alerts.reduce((acc, alert) => acc + alert.estimatedImpactDays, 0) /
      (alerts.length || 1) || 0;

  return (
    <div className="flex flex-col gap-6">
       <h1 className="text-2xl font-bold">Dashboard</h1>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Total Shipments"
          value={totalShipments}
          icon={<Package className="h-4 w-4 text-muted-foreground" />}
          description="Tracked across the supply chain"
        />
        <StatCard
          title="High-Risk Alerts"
          value={highRiskCount}
          icon={<AlertTriangle className="h-4 w-4 text-destructive" />}
          description="Require immediate attention"
        />
        <StatCard
          title="Medium-Risk Alerts"
          value={mediumRiskCount}
          icon={<ShieldCheck className="h-4 w-4 text-yellow-500" />}
          description="Potential disruptions to monitor"
        />
        <StatCard
          title="Avg. Est. Delay"
          value={`${averageDelay.toFixed(1)} days`}
          icon={<Clock className="h-4 w-4 text-muted-foreground" />}
          description="Average estimated disruption impact"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1">
            <RiskAlertsClient alerts={alerts} supplyChainDescription={supplyChainDescription} />
        </div>
         <div className="lg:col-span-1">
            <RiskVisualizationClient alerts={alerts} />
        </div>
        <div className="lg:col-span-1">
            <RiskHeatmapClient alerts={alerts} />
        </div>
      </div>
    </div>
  );
}
