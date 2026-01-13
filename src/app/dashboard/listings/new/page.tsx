'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { PricingAssistant } from '@/components/property/PricingAssistant';
import { useUser, useFirestore, addDocumentNonBlocking, FirebaseClientProvider } from '@/firebase';
import { collection } from 'firebase/firestore';
import type { Amenity, PropertyType } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
import { Loader2 } from 'lucide-react';

const availableAmenities: { id: Amenity; label: string }[] = [
  { id: 'wifi', label: 'WiFi' },
  { id: 'ac', label: 'AC' },
  { id: 'parking', label: 'Parking' },
  { id: 'washing_machine', label: 'Washing Machine' },
  { id: 'balcony', label: 'Balcony' },
  { id: 'geyser', label: 'Geyser' },
];

function NewListingPageContent() {
  const router = useRouter();
  const firestore = useFirestore();
  const { user } = useUser();
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [propertyType, setPropertyType] = useState<PropertyType | ''>('');
  const [price, setPrice] = useState('');
  const [bedrooms, setBedrooms] = useState('');
  const [bathrooms, setBathrooms] = useState('');
  const [city, setCity] = useState('');
  const [area, setArea] = useState('');
  const [address, setAddress] = useState('');
  const [selectedAmenities, setSelectedAmenities] = useState<Amenity[]>([]);

  const handleAmenityChange = (amenityId: Amenity, checked: boolean) => {
    setSelectedAmenities(prev =>
      checked ? [...prev, amenityId] : prev.filter(id => id !== amenityId)
    );
  };
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
        toast({
            variant: 'destructive',
            title: 'Not Authenticated',
            description: 'You must be logged in to create a listing.',
        });
        return;
    }
    
    setIsSubmitting(true);

    try {
        const listingsRef = collection(firestore, 'propertyListings');
        const newListing = {
            userId: user.uid,
            title,
            description,
            propertyType,
            price: Number(price),
            bedrooms: Number(bedrooms),
            bathrooms: Number(bathrooms),
            location: { city, area, address },
            amenities: selectedAmenities,
            imageIds: [], // Image uploads not implemented yet
        };

        await addDocumentNonBlocking(listingsRef, newListing);

        toast({
            title: 'Listing Created!',
            description: 'Your property has been listed successfully.',
        });

        router.push('/dashboard/listings');

    } catch (error) {
        console.error("Error creating listing:", error);
        toast({
            variant: 'destructive',
            title: 'Error',
            description: 'There was a problem creating your listing.',
        });
        setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold">Create a New Listing</h1>
        <p className="text-muted-foreground">Fill out the details below to list your property.</p>
      </div>
      
      <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-8">
            <Card>
              <CardHeader>
                <CardTitle>Property Details</CardTitle>
                <CardDescription>Provide the main information about your property.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="title">Property Title</Label>
                  <Input id="title" placeholder="e.g., Cozy 2-Bedroom Apartment" value={title} onChange={e => setTitle(e.target.value)} required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="description">Description</Label>
                  <Textarea id="description" placeholder="Describe your property in detail..." value={description} onChange={e => setDescription(e.target.value)} required />
                </div>
                 <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <div className="space-y-2">
                        <Label htmlFor="property-type">Property Type</Label>
                        <Select onValueChange={(value: PropertyType) => setPropertyType(value)} value={propertyType} required>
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
                        <Input id="price" type="number" placeholder="e.g., 25000" value={price} onChange={e => setPrice(e.target.value)} required />
                    </div>
                </div>
                 <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <div className="space-y-2">
                        <Label htmlFor="bedrooms">Bedrooms</Label>
                        <Input id="bedrooms" type="number" placeholder="e.g., 2" value={bedrooms} onChange={e => setBedrooms(e.target.value)} required />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="bathrooms">Bathrooms</Label>
                        <Input id="bathrooms" type="number" placeholder="e.g., 2" value={bathrooms} onChange={e => setBathrooms(e.target.value)} required />
                    </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Location</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                 <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <div className="space-y-2">
                        <Label htmlFor="city">City</Label>
                        <Input id="city" placeholder="e.g., Dhaka" value={city} onChange={e => setCity(e.target.value)} required />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="area">Area</Label>
                        <Input id="area" placeholder="e.g., Gulshan" value={area} onChange={e => setArea(e.target.value)} required />
                    </div>
                </div>
                 <div className="space-y-2">
                    <Label htmlFor="address">Full Address</Label>
                    <Input id="address" placeholder="e.g., 123 Main St, Gulshan, Dhaka" value={address} onChange={e => setAddress(e.target.value)} required />
                </div>
              </CardContent>
            </Card>

            <Card>
                <CardHeader><CardTitle>Amenities</CardTitle></CardHeader>
                <CardContent className="grid grid-cols-2 gap-4 md:grid-cols-3">
                    {availableAmenities.map((amenity) => (
                    <div key={amenity.id} className="flex items-center space-x-2">
                        <Checkbox 
                            id={`amenity-${amenity.id}`}
                            onCheckedChange={(checked) => handleAmenityChange(amenity.id, !!checked)}
                        />
                        <Label htmlFor={`amenity-${amenity.id}`} className="font-normal">{amenity.label}</Label>
                    </div>
                    ))}
                </CardContent>
            </Card>
            
            <Card>
                <CardHeader><CardTitle>Images</CardTitle></CardHeader>
                <CardContent>
                    <Input type="file" multiple disabled />
                    <p className="mt-2 text-sm text-muted-foreground">Image uploads are not available yet. This feature is coming soon.</p>
                </CardContent>
            </Card>
        </div>

        <div className="lg:col-span-1">
          <PricingAssistant />
        </div>
      
        <div className="lg:col-span-3 flex justify-end">
            <Button type="submit" size="lg" disabled={isSubmitting}>
              {isSubmitting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Creating...
                </>
              ) : (
                'Create Listing'
              )}
            </Button>
        </div>
      </form>
    </div>
  );
}

export default function NewListingPage() {
    return (
        <FirebaseClientProvider>
            <NewListingPageContent />
        </FirebaseClientProvider>
    )
}
