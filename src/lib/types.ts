import type {
  RiskAlertsOutput,
  AlternateSupplierSuggestionsOutput,
} from '@/ai/flows/risk-alert-dashboard';

export type RiskAlert = RiskAlertsOutput['alerts'][0];
export type AlternateSupplier =
  AlternateSupplierSuggestionsOutput['suggestions'][0];

export type Shipment = {
  id: string;
  product: string;
  origin: string;
  destination: string;
  status:
    | 'Pending'
    | 'In Transit'
    | 'Customs'
    | 'Delivered'
    | 'Delayed'
    | 'Rerouted';
  estimatedArrival: string;
  history: {
    status: string;
    location: string;
    timestamp: string;
  }[];
};
