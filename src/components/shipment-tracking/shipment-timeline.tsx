import { CheckCircle, Circle, Dot, Truck, Anchor, Plane, Building } from 'lucide-react';
import { cn } from '@/lib/utils';
import { format, parseISO } from 'date-fns';

type ShipmentTimelineProps = {
  history: {
    status: string;
    location: string;
    timestamp: string;
  }[];
};

const getIconForStatus = (status: string) => {
    const lowerStatus = status.toLowerCase();
    if (lowerStatus.includes('delivered')) return <CheckCircle className="h-4 w-4 text-accent" />;
    if (lowerStatus.includes('transit')) return <Truck className="h-4 w-4" />;
    if (lowerStatus.includes('departed')) return <Plane className="h-4 w-4" />;
    if (lowerStatus.includes('port')) return <Anchor className="h-4 w-4" />;
    if (lowerStatus.includes('facility') || lowerStatus.includes('warehouse')) return <Building className="h-4 w-4" />;
    return <Dot className="h-4 w-4" />;
}

export function ShipmentTimeline({ history }: ShipmentTimelineProps) {
  return (
    <div className="flow-root">
      <ul className="-mb-8">
        {history.map((event, eventIdx) => (
          <li key={eventIdx}>
            <div className="relative pb-8">
              {eventIdx !== history.length - 1 ? (
                <span
                  className="absolute left-4 top-4 -ml-px h-full w-0.5 bg-border"
                  aria-hidden="true"
                />
              ) : null}
              <div className="relative flex space-x-3">
                <div>
                  <span
                    className={cn(
                      'h-8 w-8 rounded-full flex items-center justify-center ring-4 ring-card',
                      eventIdx === 0 ? 'bg-primary/20' : 'bg-muted'
                    )}
                  >
                   {eventIdx === 0 ? <CheckCircle className="h-5 w-5 text-primary" /> : getIconForStatus(event.status)}
                  </span>
                </div>
                <div className="flex min-w-0 flex-1 justify-between space-x-4 pt-1.5">
                  <div>
                    <p className="text-sm font-medium text-foreground">
                      {event.status} <span className="font-normal text-muted-foreground">at {event.location}</span>
                    </p>
                  </div>
                  <div className="whitespace-nowrap text-right text-sm text-muted-foreground">
                    <time dateTime={event.timestamp}>
                        {format(parseISO(event.timestamp), "MMM d, HH:mm")}
                    </time>
                  </div>
                </div>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
