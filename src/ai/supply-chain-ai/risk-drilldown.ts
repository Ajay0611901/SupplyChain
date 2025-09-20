'use server';

/**
 * @fileOverview Provides a detailed AI-driven analysis for a specific supply chain risk.
 *
 * - getRiskDrilldown - A function that returns a detailed analysis of a given risk.
 * - RiskDrilldownInput - The input type for the getRiskDrilldown function.
 * - RiskDrilldownOutput - The return type for the getRiskDrilldown function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const RiskDrilldownInputSchema = z.object({
  riskAlert: z.object({
    riskLevel: z.enum(['High', 'Medium', 'Low']),
    location: z.string(),
    description: z.string(),
    affectedComponent: z.string(),
    estimatedImpactDays: z.number(),
    suggestedAction: z.string(),
  }),
  supplyChainDescription: z.string(),
});
export type RiskDrilldownInput = z.infer<typeof RiskDrilldownInputSchema>;

const RiskDrilldownOutputSchema = z.object({
  causalAnalysis: z.string().describe("A detailed analysis of why the disruption is happening and why it's causing delays."),
  alternateSuppliers: z.array(z.object({
    supplierName: z.string(),
    location: z.string(),
    reliabilityScore: z.number().describe('A score from 0 to 1 indicating supplier reliability.'),
    notes: z.string().describe('Key information about this supplier, such as specialties or advantages.'),
  })).describe('A list of suggested alternate suppliers for the affected component.'),
});
export type RiskDrilldownOutput = z.infer<typeof RiskDrilldownOutputSchema>;

export async function getRiskDrilldown(input: RiskDrilldownInput): Promise<RiskDrilldownOutput> {
  return riskDrilldownFlow(input);
}

const prompt = ai.definePrompt({
  name: 'riskDrilldownPrompt',
  input: { schema: RiskDrilldownInputSchema },
  output: { schema: RiskDrilldownOutputSchema },
  prompt: `You are a world-class supply chain analyst. A user has selected a specific risk alert from their dashboard and wants a detailed drilldown.

Supply Chain Context:
"{{{supplyChainDescription}}}"

Selected Risk Alert:
- Risk Level: {{{riskAlert.riskLevel}}}
- Description: {{{riskAlert.description}}}
- Affected Component: {{{riskAlert.affectedComponent}}}
- Location: {{{riskAlert.location}}}
- Estimated Impact: {{{riskAlert.estimatedImpactDays}}} days

Your Task:
1.  **Causal Analysis**: Provide a detailed analysis explaining the root causes of this specific risk. Explain why this event would lead to the estimated delays. Be specific and draw on real-world possibilities.
2.  **Alternate Suppliers**: Identify 3-4 potential alternate suppliers for the "{{riskAlert.affectedComponent}}". For each supplier, provide their location, a reliability score (from 0 to 1), and brief notes on why they are a good alternative. Ensure the suggested suppliers are in different geographical regions to promote diversification.

Generate the response in the required JSON format.
`,
});

const riskDrilldownFlow = ai.defineFlow(
  {
    name: 'riskDrilldownFlow',
    inputSchema: RiskDrilldownInputSchema,
    outputSchema: RiskDrilldownOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
