'use server';

/**
 * @fileOverview Risk Prediction AI agent.
 *
 * - getRiskPredictions - A function that retrieves real-time risk alerts for supply chain disruptions.
 * - RiskPredictionInput - The input type for the getRiskPredictions function.
 * - RiskPredictionOutput - The return type for the getRiskPredictions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RiskPredictionInputSchema = z.object({
  supplyChainDescription: z
    .string()
    .describe("A description of the user's supply chain, including key suppliers, transportation routes, and products."),
});
export type RiskPredictionInput = z.infer<typeof RiskPredictionInputSchema>;

const RiskPredictionOutputSchema = z.object({
  alerts: z.array(
    z.object({
      riskLevel: z.enum(['High', 'Medium', 'Low']).describe('The level of risk associated with the disruption.'),
      location: z.string().describe('The location affected by the disruption.'),
      description: z.string().describe('A description of the potential disruption.'),
      affectedComponent: z.string().describe('The specific part of the supply chain affected, including the component in parentheses. e.g. "Component Sourcing (Memory Chips)"'),
      estimatedImpactDays: z.number().describe('The estimated number of days of impact.'),
      suggestedAction: z.string().describe('A suggested action to mitigate the risk.'),
    })
  ).describe('A list of real-time risk alerts for supply chain disruptions.'),
});
export type RiskPredictionOutput = z.infer<typeof RiskPredictionOutputSchema>;

export async function getRiskPredictions(input: RiskPredictionInput): Promise<RiskPredictionOutput> {
  return riskPredictionFlow(input);
}

const riskPredictionPrompt = ai.definePrompt({
  name: 'riskPredictionPrompt',
  input: {schema: RiskPredictionInputSchema},
  output: {schema: RiskPredictionOutputSchema},
  prompt: `You are an AI-powered supply chain risk analysis tool. Given a description of a supply chain, identify potential risks and disruptions, and provide actionable alerts.

Supply Chain Description: {{{supplyChainDescription}}}

Based on the supply chain description, generate a list of 4-5 potential risk alerts with a focus on component sourcing.
Include a variety of sourcing locations such as Taiwan, Vietnam, South Korea, India, and the USA.
For each sourcing alert, specify the component being sourced in parentheses within the 'affectedComponent' field. For example: "Component Sourcing (Memory Chips)".

Generate alerts including the risk level (High, Medium, Low), affected location, description of the disruption, the affected component of the supply chain, the estimated impact in days, and a suggested action to mitigate the risk.`,
});

const riskPredictionFlow = ai.defineFlow(
  {
    name: 'riskPredictionFlow',
    inputSchema: RiskPredictionInputSchema,
    outputSchema: RiskPredictionOutputSchema,
  },
  async input => {
    const {output} = await riskPredictionPrompt(input);
    return output!;
  }
);
