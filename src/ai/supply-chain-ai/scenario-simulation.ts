'use server';

/**
 * @fileOverview Implements the scenario simulation flow using Genkit.
 *
 * - scenarioSimulation - A function that initiates the scenario simulation.
 * - ScenarioSimulationInput - The input type for the scenarioSimulation function.
 * - ScenarioSimulationOutput - The return type for the scenarioSimulation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ScenarioSimulationInputSchema = z.object({
  scenario: z
    .string()
    .describe('A description of the potential disruption scenario.'),
  supplyChainDetails: z
    .string()
    .describe('Details about the current supply chain configuration.'),
});
export type ScenarioSimulationInput = z.infer<typeof ScenarioSimulationInputSchema>;

const ScenarioSimulationOutputSchema = z.object({
  predictedImpact: z.string().describe('The predicted impact of the scenario on the supply chain.'),
  suggestedActions: z.string().describe('Suggested actions to mitigate the impact.'),
});
export type ScenarioSimulationOutput = z.infer<typeof ScenarioSimulationOutputSchema>;

export async function scenarioSimulation(input: ScenarioSimulationInput): Promise<ScenarioSimulationOutput> {
  return scenarioSimulationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'scenarioSimulationPrompt',
  input: {schema: ScenarioSimulationInputSchema},
  output: {schema: ScenarioSimulationOutputSchema},
  prompt: `You are an AI supply chain expert. A user is providing a potential disruption scenario and details about their supply chain configuration.  Your job is to analyze the scenario and predict its impact on the supply chain, then suggest actions to mitigate the impact.

Scenario: {{{scenario}}}
Supply Chain Details: {{{supplyChainDetails}}}

Respond with the predicted impact and suggested actions.
`,
});

const scenarioSimulationFlow = ai.defineFlow(
  {
    name: 'scenarioSimulationFlow',
    inputSchema: ScenarioSimulationInputSchema,
    outputSchema: ScenarioSimulationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
