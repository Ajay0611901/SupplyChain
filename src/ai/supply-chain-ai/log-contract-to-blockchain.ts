'use server';

/**
 * @fileOverview A blockchain simulator flow for smart contracts.
 *
 * - logContractToBlockchain - A function that simulates logging a smart contract to a blockchain.
 * - LogContractToBlockchainInput - The input type for the logContractToBlockchain function.
 * - LogContractToBlockchainOutput - The return type for the logContractToBlockchain function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import SHA256 from 'crypto-js/sha256';

const LogContractToBlockchainInputSchema = z.object({
  supplierName: z.string(),
  partName: z.string(),
  quantity: z.coerce.number(),
  pricePerUnit: z.coerce.number(),
  deliveryDeadline: z.string(),
  paymentTerms: z.string(),
  inspectionPeriodDays: z.coerce.number(),
});

export type LogContractToBlockchainInput = z.infer<typeof LogContractToBlockchainInputSchema>;

const LogContractToBlockchainOutputSchema = z.object({
  status: z.enum(['success', 'error']),
  transactionHash: z.string().describe('The simulated blockchain transaction hash for the contract.'),
  verifiedAt: z.string().describe('The ISO timestamp of when the verification occurred.'),
  message: z.string().optional().describe('An optional message, usually for errors.'),
});

export type LogContractToBlockchainOutput = z.infer<typeof LogContractToBlockchainOutputSchema>;

export async function logContractToBlockchain(
  input: LogContractToBlockchainInput
): Promise<LogContractToBlockchainOutput> {
  return logContractToBlockchainFlow(input);
}

const logContractToBlockchainFlow = ai.defineFlow(
  {
    name: 'logContractToBlockchainFlow',
    inputSchema: LogContractToBlockchainInputSchema,
    outputSchema: LogContractToBlockchainOutputSchema,
  },
  async (input) => {
    const timestamp = new Date().toISOString();
    
    // 1. Combine all contract data into a single string for hashing
    const blockData = JSON.stringify(input) + timestamp;
    
    // 2. Create the SHA-256 hash
    const blockHash = SHA256(blockData).toString();

    // 3. Simulate a network delay for realism
    await new Promise(resolve => setTimeout(resolve, 2000));

    // 4. Return the successful result
    return {
      status: 'success',
      transactionHash: blockHash,
      verifiedAt: timestamp,
    };
  }
);
