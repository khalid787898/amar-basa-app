'use client';

import { useFormState } from 'react-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Sparkles, Loader2 } from 'lucide-react';
import { suggestOptimalPricingAction } from '@/actions';

const initialState = {
  suggestedRentalPrice: null,
  reasoning: null,
  error: null,
};

export function PricingAssistant() {
  const [state, formAction] = useFormState(suggestOptimalPricingAction, initialState);

  const SubmitButton = ({ pending }: { pending: boolean }) => (
    <Button type="submit" disabled={pending} className="w-full">
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Suggesting...
        </>
      ) : (
        <>
          <Sparkles className="mr-2 h-4 w-4" />
          Suggest Optimal Price
        </>
      )}
    </Button>
  );

  return (
    <Card className="sticky top-24">
      <CardHeader>
        <CardTitle>AI Pricing Assistant</CardTitle>
        <CardDescription>
          Get an AI-powered price suggestion based on property details and market data.
        </CardDescription>
      </CardHeader>
      <form action={formAction}>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="propertyDescription">Property Description</Label>
            <Textarea id="propertyDescription" name="propertyDescription" required placeholder="A brief but detailed description of the property, its size, and condition." />
          </div>
          <div className="space-y-2">
            <Label htmlFor="location">Location</Label>
            <Input id="location" name="location" required placeholder="e.g., Gulshan, Dhaka" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="propertyType">Type</Label>
              <Select name="propertyType" required>
                <SelectTrigger id="propertyType"><SelectValue placeholder="Select" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="apartment">Apartment</SelectItem>
                  <SelectItem value="house">House</SelectItem>
                  <SelectItem value="condo">Condo</SelectItem>
                  <SelectItem value="mess">Mess</SelectItem>
                </SelectContent>
              </Select>
            </div>
             <div className="space-y-2">
              <Label htmlFor="numberOfBedrooms">Bedrooms</Label>
              <Input id="numberOfBedrooms" name="numberOfBedrooms" type="number" required placeholder="e.g., 2" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="numberOfBathrooms">Bathrooms</Label>
              <Input id="numberOfBathrooms" name="numberOfBathrooms" type="number" required placeholder="e.g., 2" />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="comparablePropertyData">Comparable Properties (JSON, Optional)</Label>
            <Textarea id="comparablePropertyData" name="comparablePropertyData" placeholder='e.g., [{"price": 26000, "bedrooms": 2}]' />
          </div>
          <Button type="submit" className="w-full">
            <Sparkles className="mr-2 h-4 w-4" />
            Suggest Optimal Price
          </Button>
        </CardContent>
      </form>
      {(state?.suggestedRentalPrice || state?.error) && (
        <CardFooter className="flex flex-col items-start gap-4 border-t pt-4">
          {state.suggestedRentalPrice && (
             <div className="w-full rounded-lg bg-background p-4">
              <h4 className="font-semibold">AI Suggestion</h4>
              <p className="mt-2 text-2xl font-bold text-primary">
                ৳{state.suggestedRentalPrice.toLocaleString('en-IN')}
                <span className="text-sm font-normal text-muted-foreground">/month</span>
              </p>
              <p className="mt-2 text-sm text-muted-foreground">{state.reasoning}</p>
            </div>
          )}
          {state.error && (
            <div className="w-full rounded-lg border border-destructive/50 bg-destructive/10 p-4 text-sm text-destructive">
              <h4 className="font-semibold">Error</h4>
              <p>{state.error}</p>
            </div>
          )}
        </CardFooter>
      )}
    </Card>
  );
}
