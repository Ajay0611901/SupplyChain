'use client';

import type { RiskAlert } from '@/lib/types';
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
import { Badge } from '@/components/ui/badge';
import {
  AlertTriangle,
  ShieldCheck,
  Shield,
  Activity,
} from 'lucide-react';

type RiskAlertsClientProps = {
  alerts: RiskAlert[];
};

const riskLevelConfig = {
  High: {
    icon: <AlertTriangle className="h-4 w-4 text-destructive" />,
    variant: 'destructive',
    className: 'text-destructive',
  },
  Medium: {
    icon: <ShieldCheck className="h-4 w-4 text-yellow-500" />,
    variant: 'secondary',
    className: 'text-yellow-500',
  },
  Low: {
    icon: <Shield className="h-4 w-4 text-green-500" />,
    variant: 'outline',
    className: 'text-green-500',
  },
} as const;

export function RiskAlertsClient({ alerts }: RiskAlertsClientProps) {
  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>Real-Time Risk Alerts</CardTitle>
        <CardDescription>
          AI-driven predictions of potential supply chain disruptions.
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
                  <TableRow key={index}>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        {config.icon}
                        <span className={`font-medium ${config.className}`}>{alert.riskLevel}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                        <div className="font-medium">{alert.description}</div>
                        <div className="text-xs text-muted-foreground">{alert.affectedComponent}</div>
                    </TableCell>
                    <TableCell>{alert.location}</TableCell>
                    <TableCell className="text-center">{alert.estimatedImpactDays}d</TableCell>
                    <TableCell className="text-muted-foreground text-xs">{alert.suggestedAction}</TableCell>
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
  );
}
