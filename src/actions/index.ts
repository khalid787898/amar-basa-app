'use server';

import { suggestOptimalPricing, SuggestOptimalPricingInput } from '@/ai/flows/suggest-optimal-pricing';

interface FormState {
  suggestedRentalPrice: number | null;
  reasoning: string | null;
  error: string | null;
}

export async function suggestOptimalPricingAction(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const comparableData = formData.get('comparablePropertyData') as string;
  
  try {
    const input: SuggestOptimalPricingInput = {
      propertyDescription: formData.get('propertyDescription') as string,
      location: formData.get('location') as string,
      propertyType: formData.get('propertyType') as string,
      numberOfBedrooms: Number(formData.get('numberOfBedrooms')),
      numberOfBathrooms: Number(formData.get('numberOfBathrooms')),
      comparablePropertyData: comparableData || '[]',
    };

    // Basic validation
    if (!input.propertyDescription || !input.location || !input.propertyType || isNaN(input.numberOfBedrooms) || isNaN(input.numberOfBathrooms)) {
        return { suggestedRentalPrice: null, reasoning: null, error: "Please fill in all required fields." };
    }

    const result = await suggestOptimalPricing(input);

    return {
      suggestedRentalPrice: result.suggestedRentalPrice,
      reasoning: result.reasoning,
      error: null,
    };
  } catch (e) {
    const error = e instanceof Error ? e.message : 'An unknown error occurred.';
    return {
      suggestedRentalPrice: null,
      reasoning: null,
      error: `Failed to get suggestion: ${error}`,
    };
  }
}
