'use server';

/**
 * @fileOverview A blockchain simulator flow.
 *
 * - logShipmentToBlockchain - A function that simulates logging a shipment to a blockchain.
 * - LogShipmentToBlockchainInput - The input type for the logShipmentToBlockchain function.
 * - LogShipmentToBlockchainOutput - The return type for the logShipmentToBlockchain function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import SHA256 from 'crypto-js/sha256';

const LogShipmentToBlockchainInputSchema = z.object({
  shipmentId: z.string().describe('The ID of the shipment.'),
  product: z.string().describe('The product being shipped.'),
  origin: z.string().describe('The origin of the shipment.'),
  destination: z.string().describe('The destination of the shipment.'),
});

export type LogShipmentToBlockchainInput = z.infer<typeof LogShipmentToBlockchainInputSchema>;

const LogShipmentToBlockchainOutputSchema = z.object({
  status: z.enum(['success', 'error']),
  transactionHash: z.string().describe('The simulated blockchain transaction hash.'),
  verifiedAt: z.string().describe('The ISO timestamp of when the verification occurred.'),
  message: z.string().optional().describe('An optional message, usually for errors.'),
});

export type LogShipmentToBlockchainOutput = z.infer<typeof LogShipmentToBlockchainOutputSchema>;

export async function logShipmentToBlockchain(
  input: LogShipmentToBlockchainInput
): Promise<LogShipmentToBlockchainOutput> {
  return logShipmentToBlockchainFlow(input);
}

const logShipmentToBlockchainFlow = ai.defineFlow(
  {
    name: 'logShipmentToBlockchainFlow',
    inputSchema: LogShipmentToBlockchainInputSchema,
    outputSchema: LogShipmentToBlockchainOutputSchema,
  },
  async (input) => {
    const timestamp = new Date().toISOString();
    
    // 1. Combine data into a single string for hashing
    const blockData = `${input.shipmentId}-${input.product}-${input.origin}-${input.destination}-${timestamp}`;
    
    // 2. Create the SHA-256 hash
    const blockHash = SHA256(blockData).toString();

    // 3. Simulate a delay for realism
    await new Promise(resolve => setTimeout(resolve, 1500));

    // 4. Return the result
    return {
      status: 'success',
      transactionHash: blockHash,
      verifiedAt: timestamp,
    };
  }
);
