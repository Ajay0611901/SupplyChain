import { mockShipments } from '@/lib/mock-data';
import type { Shipment } from '@/lib/types';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter
} from '@/components/ui/card';
import { ShipmentTimeline } from '@/components/shipment-tracking/shipment-timeline';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';

const statusStyles: { [key in Shipment['status']]: string } = {
  'In Transit': 'bg-blue-500/20 text-blue-700 dark:text-blue-400 border-blue-500/30',
  Pending: 'bg-gray-500/20 text-gray-700 dark:text-gray-400 border-gray-500/30',
  Customs: 'bg-purple-500/20 text-purple-700 dark:text-purple-400 border-purple-500/30',
  Delivered: 'bg-green-500/20 text-green-700 dark:text-green-400 border-green-500/30',
  Delayed: 'bg-destructive/20 text-destructive dark:text-destructive-foreground border-destructive/30',
  Rerouted: 'bg-yellow-500/20 text-yellow-700 dark:text-yellow-400 border-yellow-500/30',
};


export default function ShipmentTrackingPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Shipment Tracking</h1>
      {mockShipments.map((shipment) => (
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
              <Badge variant="outline" className={statusStyles[shipment.status]}>{shipment.status}</Badge>
            </div>
          </CardHeader>
          <CardContent>
             <ShipmentTimeline history={shipment.history} />
          </CardContent>
          <CardFooter className='text-sm text-muted-foreground'>
             <p>Estimated Arrival: {shipment.estimatedArrival}</p>
          </CardFooter>
        </Card>
      ))}
    </div>
  );
}
