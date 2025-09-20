'use client';

import { useState } from 'react';
import { mockShipments } from '@/lib/mock-data';
import type { Shipment } from '@/lib/types';
import {
  logShipmentToBlockchain,
  type LogShipmentToBlockchainOutput,
} from '@/ai/supply-chain-ai/log-to-blockchain';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from '@/components/ui/card';
import { ShipmentTimeline } from '@/components/shipment-tracking/shipment-timeline';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Check, Fingerprint, LoaderCircle } from 'lucide-react';
import { format, parseISO } from 'date-fns';

const statusStyles: { [key in Shipment['status']]: string } = {
  'In Transit': 'bg-blue-500/20 text-blue-700 dark:text-blue-400 border-blue-500/30',
  Pending: 'bg-gray-500/20 text-gray-700 dark:text-gray-400 border-gray-500/30',
  Customs: 'bg-purple-500/20 text-purple-700 dark:text-purple-400 border-purple-500/30',
  Delivered: 'bg-green-500/20 text-green-700 dark:text-green-400 border-green-500/30',
  Delayed: 'bg-destructive/20 text-destructive dark:text-destructive-foreground border-destructive/30',
  Rerouted: 'bg-yellow-500/20 text-yellow-700 dark:text-yellow-400 border-yellow-500/30',
};

type VerificationState = {
  [shipmentId: string]: {
    isLoading: boolean;
    result: LogShipmentToBlockchainOutput | null;
  };
};

export default function ShipmentTrackingPage() {
  const [verificationStates, setVerificationStates] = useState<VerificationState>({});

  const handleVerifyOnBlockchain = async (shipment: Shipment) => {
    setVerificationStates((prev) => ({
      ...prev,
      [shipment.id]: { isLoading: true, result: null },
    }));

    try {
      const result = await logShipmentToBlockchain({
        shipmentId: shipment.id,
        product: shipment.product,
        origin: shipment.origin,
        destination: shipment.destination,
      });
      setVerificationStates((prev) => ({
        ...prev,
        [shipment.id]: { isLoading: false, result },
      }));
    } catch (error) {
      console.error('Blockchain verification failed:', error);
      const result: LogShipmentToBlockchainOutput = {
        status: 'error',
        transactionHash: '',
        verifiedAt: '',
        message: error instanceof Error ? error.message : 'An unknown error occurred.',
      };
       setVerificationStates((prev) => ({
        ...prev,
        [shipment.id]: { isLoading: false, result },
      }));
    }
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Shipment Tracking</h1>
      {mockShipments.map((shipment) => {
        const verificationState = verificationStates[shipment.id];

        return (
          <Card key={shipment.id}>
            <CardHeader>
              <div className="flex justify-between items-start">
                <div>
                  <CardTitle className="text-lg">
                    {shipment.id} - {shipment.product}
                  </CardTitle>
                  <CardDescription>
                    {shipment.origin} to {shipment.destination}
                  </CardDescription>
                </div>
                <Badge variant="outline" className={statusStyles[shipment.status]}>
                  {shipment.status}
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <ShipmentTimeline history={shipment.history} />
            </CardContent>
            <CardFooter className="flex-col items-start gap-4">
              <div className="text-sm text-muted-foreground">
                <p>Estimated Arrival: {shipment.estimatedArrival}</p>
              </div>
              
              {verificationState?.result?.status === 'success' ? (
                <div className="w-full p-3 bg-green-500/10 border border-green-500/20 rounded-lg">
                  <div className="flex items-center gap-2 mb-1">
                    <Check className="h-4 w-4 text-green-600" />
                    <p className="font-semibold text-green-700 dark:text-green-400">
                      Verified on Ledger
                    </p>
                  </div>
                  <p className="text-xs text-muted-foreground break-all">
                    Hash: {verificationState.result.transactionHash}
                  </p>
                   <p className="text-xs text-muted-foreground mt-1">
                    Verified at: {format(parseISO(verificationState.result.verifiedAt), "MMM d, yyyy HH:mm:ss")}
                  </p>
                </div>
              ) : (
                <Button
                  onClick={() => handleVerifyOnBlockchain(shipment)}
                  disabled={verificationState?.isLoading}
                  variant="outline"
                  size="sm"
                >
                  {verificationState?.isLoading ? (
                    <LoaderCircle className="mr-2 h-4 w-4 animate-spin" />
                  ) : (
                    <Fingerprint className="mr-2 h-4 w-4" />
                  )}
                  {verificationState?.isLoading ? 'Verifying...' : 'Verify on Ledger'}
                </Button>
              )}

              {verificationState?.result?.status === 'error' && (
                <div className="mt-2 text-sm text-destructive">
                    Verification Failed: {verificationState.result.message}
                </div>
              )}
            </CardFooter>
          </Card>
        );
      })}
    </div>
  );
}
