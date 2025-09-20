'use server';

/**
 * @fileOverview A flow for suggesting alternate suppliers based on AI analysis.
 *
 * - getAlternateSupplierSuggestions - A function that returns alternate supplier suggestions.
 * - AlternateSupplierSuggestionsInput - The input type for the getAlternateSupplierSuggestions function.
 * - AlternateSupplierSuggestionsOutput - The return type for the getAlternateSupplierSuggestions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AlternateSupplierSuggestionsInputSchema = z.object({
  currentSupplier: z
    .string()
    .describe('The name of the current supplier.'),
  partName: z
    .string()
    .describe('The name of the part being supplied.'),
  quantityNeeded: z
    .number()
    .describe('The quantity of the part needed.'),
  deliveryDate: z
    .string()
    .describe('The desired delivery date (ISO format).'),
  location: z
    .string()
    .describe('The location where the parts need to be delivered.'),
  reasonForSeekingAlternate: z
    .string()
    .describe('The reason for seeking an alternate supplier (e.g., disruption, shortage).'),
});

export type AlternateSupplierSuggestionsInput = z.infer<
  typeof AlternateSupplierSuggestionsInputSchema
>;

const AlternateSupplierSuggestionsOutputSchema = z.object({
  suggestions: z.array(
    z.object({
      supplierName: z.string().describe('The name of the alternate supplier.'),
      estimatedDeliveryDate: z
        .string()
        .describe('The estimated delivery date (ISO format).'),
      pricePerUnit: z.number().describe('The price per unit from this supplier.'),
      reliabilityScore: z
        .number()
        .describe('A score (0-1) indicating the supplier reliability.'),
      notes: z.string().describe('Any relevant notes about this supplier.'),
    })
  ).describe('An array of alternate supplier suggestions.'),
});

export type AlternateSupplierSuggestionsOutput = z.infer<
  typeof AlternateSupplierSuggestionsOutputSchema
>;

export async function getAlternateSupplierSuggestions(
  input: AlternateSupplierSuggestionsInput
): Promise<AlternateSupplierSuggestionsOutput> {
  return alternateSupplierSuggestionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'alternateSupplierSuggestionsPrompt',
  input: {schema: AlternateSupplierSuggestionsInputSchema},
  output: {schema: AlternateSupplierSuggestionsOutputSchema},
  prompt: `You are a supply chain expert providing alternate supplier suggestions.

  Current Supplier: {{{currentSupplier}}}
  Part Name: {{{partName}}}
  Quantity Needed: {{{quantityNeeded}}}
  Delivery Date: {{{deliveryDate}}}
  Location: {{{location}}}
  Reason for Seeking Alternate: {{{reasonForSeekingAlternate}}}

  Provide a list of alternate supplier suggestions, including their estimated delivery date, price per unit, reliability score, and any relevant notes. The reliability score should be between 0 and 1.
  Make sure estimatedDeliveryDate is later or same as the requested Delivery Date.
  Make sure to return the data in the required JSON format.
  `,
});

const alternateSupplierSuggestionsFlow = ai.defineFlow(
  {
    name: 'alternateSupplierSuggestionsFlow',
    inputSchema: AlternateSupplierSuggestionsInputSchema,
    outputSchema: AlternateSupplierSuggestionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
