import type {
  RiskPredictionOutput,
} from '@/ai/supply-chain-ai/risk-prediction';
import type {
  AlternateSupplierSuggestionsOutput
} from '@/ai/supply-chain-ai/alternate-supplier-suggestions';


export type RiskAlert = RiskPredictionOutput['alerts'][0];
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
