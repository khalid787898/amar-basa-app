'use server';

/**
 * @fileOverview AI flow to suggest an optimal rental price for a property listing.
 *
 * - suggestOptimalPricing - An exported function that suggests the optimal price.
 * - SuggestOptimalPricingInput - The input type for the suggestOptimalPricing function.
 * - SuggestOptimalPricingOutput - The return type for the suggestOptimalPricing function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestOptimalPricingInputSchema = z.object({
  propertyDescription: z
    .string()
    .describe('Detailed description of the property, including size, amenities, and condition.'),
  location: z.string().describe('The city, area, and neighborhood of the property.'),
  propertyType: z.string().describe('The type of property, e.g., apartment, house, condo.'),
  numberOfBedrooms: z.number().describe('The number of bedrooms in the property.'),
  numberOfBathrooms: z.number().describe('The number of bathrooms in the property.'),
  comparablePropertyData: z
    .string()
    .describe(
      'Data on comparable properties in the area, including rental prices, sizes, amenities, and condition. Should be in JSON format.'
    ),
});
export type SuggestOptimalPricingInput = z.infer<typeof SuggestOptimalPricingInputSchema>;

const SuggestOptimalPricingOutputSchema = z.object({
  suggestedRentalPrice: z
    .number()
    .describe('The AI-suggested optimal rental price for the property.'),
  reasoning: z.string().describe('The AI reasoning behind the suggested price.'),
});
export type SuggestOptimalPricingOutput = z.infer<typeof SuggestOptimalPricingOutputSchema>;

export async function suggestOptimalPricing(
  input: SuggestOptimalPricingInput
): Promise<SuggestOptimalPricingOutput> {
  return suggestOptimalPricingFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestOptimalPricingPrompt',
  input: {schema: SuggestOptimalPricingInputSchema},
  output: {schema: SuggestOptimalPricingOutputSchema},
  prompt: `You are an AI real estate pricing expert. You will suggest an optimal monthly rental price for a property based on its description, location, and comparable properties in the area.

Property Description: {{{propertyDescription}}}
Location: {{{location}}}
Property Type: {{{propertyType}}}
Number of Bedrooms: {{{numberOfBedrooms}}}
Number of Bathrooms: {{{numberOfBathrooms}}}
Comparable Property Data: {{{comparablePropertyData}}}

Consider all these factors and provide a suggested monthly rental price, along with clear reasoning for your suggestion.

Format the output as a JSON object.`,
});

const suggestOptimalPricingFlow = ai.defineFlow(
  {
    name: 'suggestOptimalPricingFlow',
    inputSchema: SuggestOptimalPricingInputSchema,
    outputSchema: SuggestOptimalPricingOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
