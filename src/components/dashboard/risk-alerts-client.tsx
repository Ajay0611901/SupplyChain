'use client';

import * as React from 'react';
import type { RiskAlert } from '@/lib/types';
import {
  getRiskDrilldown,
  type RiskDrilldownOutput,
} from '@/ai/supply-chain-ai/risk-drilldown';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { Progress } from '@/components/ui/progress';
import {
  AlertTriangle,
  ShieldCheck,
  Shield,
  Activity,
  LoaderCircle,
  Wand2,
  Users,
  Lightbulb,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { ScrollArea } from '../ui/scroll-area';

type RiskAlertsClientProps = {
  alerts: RiskAlert[];
  supplyChainDescription: string;
};

const riskLevelConfig = {
  High: {
    icon: <AlertTriangle className="h-4 w-4 text-destructive" />,
    className: 'text-destructive',
  },
  Medium: {
    icon: <ShieldCheck className="h-4 w-4 text-yellow-500" />,
    className: 'text-yellow-500',
  },
  Low: {
    icon: <Shield className="h-4 w-4 text-green-500" />,
    className: 'text-green-500',
  },
} as const;

export function RiskAlertsClient({
  alerts,
  supplyChainDescription,
}: RiskAlertsClientProps) {
  const [selectedAlert, setSelectedAlert] = React.useState<RiskAlert | null>(
    null
  );
  const [drilldownResult, setDrilldownResult] =
    React.useState<RiskDrilldownOutput | null>(null);
  const [loading, setLoading] = React.useState(false);

  const handleRowClick = async (alert: RiskAlert) => {
    setSelectedAlert(alert);
    setLoading(true);
    setDrilldownResult(null);
    try {
      const result = await getRiskDrilldown({
        riskAlert: alert,
        supplyChainDescription,
      });
      setDrilldownResult(result);
    } catch (e) {
      console.error('Error getting risk drilldown:', e);
    } finally {
      setLoading(false);
    }
  };

  const handleCloseDialog = (open: boolean) => {
    if (!open) {
      setSelectedAlert(null);
      setDrilldownResult(null);
    }
  };

  return (
    <>
      <Card className="h-full">
        <CardHeader>
          <CardTitle>Real-Time Risk Alerts</CardTitle>
          <CardDescription>
            AI-driven predictions of potential supply chain disruptions. Click an
            alert for a detailed analysis.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Risk</TableHead>
                <TableHead>Description</TableHead>
                <TableHead>Location</TableHead>
                <TableHead>Impact</TableHead>
                <TableHead>Suggested Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {alerts.length > 0 ? (
                alerts.map((alert, index) => {
                  const config = riskLevelConfig[alert.riskLevel];
                  return (
                    <TableRow
                      key={index}
                      className="cursor-pointer"
                      onClick={() => handleRowClick(alert)}
                    >
                      <TableCell>
                        <div className="flex items-center gap-2">
                          {config.icon}
                          <span className={`font-medium ${config.className}`}>
                            {alert.riskLevel}
                          </span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="font-medium">{alert.description}</div>
                        <div className="text-xs text-muted-foreground">
                          {alert.affectedComponent}
                        </div>
                      </TableCell>
                      <TableCell>{alert.location}</TableCell>
                      <TableCell className="text-center">
                        {alert.estimatedImpactDays}d
                      </TableCell>
                      <TableCell className="text-muted-foreground text-xs">
                        {alert.suggestedAction}
                      </TableCell>
                    </TableRow>
                  );
                })
              ) : (
                <TableRow>
                  <TableCell colSpan={5} className="text-center h-48">
                    <div className="flex flex-col items-center justify-center gap-2 text-muted-foreground">
                      <Activity className="h-8 w-8" />
                      <span>No active risk alerts.</span>
                    </div>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Dialog open={!!selectedAlert} onOpenChange={handleCloseDialog}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            {selectedAlert && (
              <>
                <DialogTitle className="flex items-center gap-2 text-xl pr-6">
                  <span
                    className={cn(
                      'p-1.5 rounded-full',
                      selectedAlert.riskLevel === 'High' &&
                        'bg-destructive/10 text-destructive',
                      selectedAlert.riskLevel === 'Medium' &&
                        'bg-yellow-500/10 text-yellow-500',
                      selectedAlert.riskLevel === 'Low' &&
                        'bg-green-500/10 text-green-500'
                    )}
                  >
                    {riskLevelConfig[selectedAlert.riskLevel].icon}
                  </span>
                  {selectedAlert.description}
                </DialogTitle>
                <DialogDescription>
                  AI-powered drilldown for the{' '}
                  <span
                    className={cn(
                      'font-semibold',
                      riskLevelConfig[selectedAlert.riskLevel].className
                    )}
                  >
                    {selectedAlert.riskLevel}-risk
                  </span>{' '}
                  event affecting{' '}
                  <span className="font-semibold">
                    {selectedAlert.affectedComponent}
                  </span>
                  .
                </DialogDescription>
              </>
            )}
          </DialogHeader>
          <ScrollArea className="max-h-[60vh] pr-4">
            <div className="py-4 space-y-6">
              {loading && (
                <div className="flex flex-col items-center gap-2 text-muted-foreground py-10">
                  <LoaderCircle
                    className="h-10 w-10 animate-spin text-primary"
                  />
                  <p className="font-semibold">Generating AI Analysis...</p>
                  <p className="text-sm text-center">
                    Analyzing root causes and searching for alternate suppliers.
                  </p>
                </div>
              )}
              {drilldownResult && (
                <div className="space-y-6 animate-in fade-in-50 duration-500">
                  <div className="space-y-2">
                    <h3 className="font-semibold flex items-center gap-2">
                      <Lightbulb className="h-5 w-5 text-accent" />
                      Causal Analysis
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {drilldownResult.causalAnalysis}
                    </p>
                  </div>
                  <div className="space-y-4">
                    <h3 className="font-semibold flex items-center gap-2">
                      <Users className="h-5 w-5 text-primary" />
                      Alternate Supplier Suggestions
                    </h3>
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Supplier</TableHead>
                          <TableHead>Location</TableHead>
                          <TableHead>Reliability</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {drilldownResult.alternateSuppliers.map((s, i) => (
                          <TableRow key={i}>
                            <TableCell>
                              <div className="font-medium">{s.supplierName}</div>
                              <div className="text-xs text-muted-foreground">
                                {s.notes}
                              </div>
                            </TableCell>
                            <TableCell>{s.location}</TableCell>
                            <TableCell>
                              <div className="flex items-center gap-2">
                                <Progress
                                  value={s.reliabilityScore * 100}
                                  className="w-20 h-2"
                                />
                                <span>
                                  {(s.reliabilityScore * 100).toFixed(0)}%
                                </span>
                              </div>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                </div>
              )}
            </div>
          </ScrollArea>
        </DialogContent>
      </Dialog>
    </>
  );
}
