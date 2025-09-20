'use server';

/**
 * @fileOverview Risk Alert Dashboard AI agent.
 *
 * - getRiskAlerts - A function that retrieves real-time risk alerts for supply chain disruptions.
 * - RiskAlertsInput - The input type for the getRiskAlerts function.
 * - RiskAlertsOutput - The return type for the getRiskAlerts function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RiskAlertsInputSchema = z.object({
  supplyChainDescription: z
    .string()
    .describe("A description of the user's supply chain, including key suppliers, transportation routes, and products."),
});
export type RiskAlertsInput = z.infer<typeof RiskAlertsInputSchema>;

const RiskAlertsOutputSchema = z.object({
  alerts: z.array(
    z.object({
      riskLevel: z.enum(['High', 'Medium', 'Low']).describe('The level of risk associated with the disruption.'),
      location: z.string().describe('The location affected by the disruption.'),
      description: z.string().describe('A description of the potential disruption.'),
      affectedComponent: z.string().describe('The specific part of the supply chain affected.'),
      estimatedImpactDays: z.number().describe('The estimated number of days of impact.'),
      suggestedAction: z.string().describe('A suggested action to mitigate the risk.'),
    })
  ).describe('A list of real-time risk alerts for supply chain disruptions.'),
});
export type RiskAlertsOutput = z.infer<typeof RiskAlertsOutputSchema>;

export async function getRiskAlerts(input: RiskAlertsInput): Promise<RiskAlertsOutput> {
  return riskAlertsFlow(input);
}

const riskAlertsPrompt = ai.definePrompt({
  name: 'riskAlertsPrompt',
  input: {schema: RiskAlertsInputSchema},
  output: {schema: RiskAlertsOutputSchema},
  prompt: `You are an AI-powered supply chain risk analysis tool. Given a description of a supply chain, identify potential risks and disruptions, and provide actionable alerts.

Supply Chain Description: {{{supplyChainDescription}}}

Based on the supply chain description, generate a list of potential risk alerts, including the risk level (High, Medium, Low), affected location, description of the disruption, the affected component of the supply chain, the estimated impact in days, and a suggested action to mitigate the risk.`,
});

const riskAlertsFlow = ai.defineFlow(
  {
    name: 'riskAlertsFlow',
    inputSchema: RiskAlertsInputSchema,
    outputSchema: RiskAlertsOutputSchema,
  },
  async input => {
    const {output} = await riskAlertsPrompt(input);
    return output!;
  }
);
