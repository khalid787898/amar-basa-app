import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Separator } from '@/components/ui/separator';
import { PricingAssistant } from '@/components/property/PricingAssistant';

export default function NewListingPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold">Create a New Listing</h1>
        <p className="text-muted-foreground">Fill out the details below to list your property.</p>
      </div>
      
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>Property Details</CardTitle>
                <CardDescription>Provide the main information about your property.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="title">Property Title</Label>
                  <Input id="title" placeholder="e.g., Cozy 2-Bedroom Apartment" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="description">Description</Label>
                  <Textarea id="description" placeholder="Describe your property in detail..." />
                </div>
                 <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <div className="space-y-2">
                        <Label htmlFor="property-type">Property Type</Label>
                        <Select>
                            <SelectTrigger id="property-type"><SelectValue placeholder="Select type" /></SelectTrigger>
                            <SelectContent>
                                <SelectItem value="apartment">Apartment</SelectItem>
                                <SelectItem value="house">House</SelectItem>
                                <SelectItem value="mess">Mess</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                     <div className="space-y-2">
                        <Label htmlFor="price">Monthly Rent (৳)</Label>
                        <Input id="price" type="number" placeholder="e.g., 25000" />
                    </div>
                </div>
                 <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <div className="space-y-2">
                        <Label htmlFor="bedrooms">Bedrooms</Label>
                        <Input id="bedrooms" type="number" placeholder="e.g., 2" />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="bathrooms">Bathrooms</Label>
                        <Input id="bathrooms" type="number" placeholder="e.g., 2" />
                    </div>
                </div>
              </CardContent>
            </Card>

            <Card className="mt-8">
              <CardHeader>
                <CardTitle>Location</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                 <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <div className="space-y-2">
                        <Label htmlFor="city">City</Label>
                        <Input id="city" placeholder="e.g., Dhaka" />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="area">Area</Label>
                        <Input id="area" placeholder="e.g., Gulshan" />
                    </div>
                </div>
                 <div className="space-y-2">
                    <Label htmlFor="address">Full Address</Label>
                    <Input id="address" placeholder="e.g., 123 Main St, Gulshan, Dhaka" />
                </div>
              </CardContent>
            </Card>

            <Card className="mt-8">
                <CardHeader><CardTitle>Amenities</CardTitle></CardHeader>
                <CardContent className="grid grid-cols-2 gap-4 md:grid-cols-3">
                    {['WiFi', 'AC', 'Parking', 'Washing Machine', 'Balcony', 'Geyser'].map((amenity) => (
                    <div key={amenity} className="flex items-center space-x-2">
                        <Checkbox id={`amenity-${amenity}`} />
                        <Label htmlFor={`amenity-${amenity}`} className="font-normal">{amenity}</Label>
                    </div>
                    ))}
                </CardContent>
            </Card>
            
            <Card className="mt-8">
                <CardHeader><CardTitle>Images</CardTitle></CardHeader>
                <CardContent>
                    <Input type="file" multiple />
                    <p className="mt-2 text-sm text-muted-foreground">Upload up to 5 images.</p>
                </CardContent>
            </Card>
        </div>

        <div className="lg:col-span-1">
          <PricingAssistant />
        </div>
      </div>
      
      <div className="flex justify-end">
          <Button size="lg">Create Listing</Button>
      </div>
    </div>
  );
}
