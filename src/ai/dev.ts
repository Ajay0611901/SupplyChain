'use server';

import { config } from 'dotenv';
config();

import '@/ai/supply-chain-ai/scenario-simulation.ts';
import '@/ai/supply-chain-ai/risk-prediction.ts';
import '@/ai/supply-chain-ai/alternate-supplier-suggestions.ts';
import '@/ai/supply-chain-ai/risk-drilldown.ts';
import '@/ai/supply-chain-ai/log-to-blockchain.ts';
import '@/ai/supply-chain-ai/log-contract-to-blockchain.ts';
