import { sampleListings } from '@/lib/data';
import { notFound } from 'next/navigation';
import { ImageGallery } from '@/components/property/ImageGallery';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Button } from '@/components/ui/button';
import { MapPin, BedDouble, Bath, Wifi, Wind, Car, WashingMachine, RectangleVertical, Droplets, Phone, Mail } from 'lucide-react';
import type { Amenity } from '@/lib/types';
import Link from 'next/link';

const amenityIcons: Record<Amenity, React.ElementType> = {
  wifi: Wifi,
  ac: Wind,
  parking: Car,
  washing_machine: WashingMachine,
  balcony: RectangleVertical,
  geyser: Droplets,
};

const amenityLabels: Record<Amenity, string> = {
    wifi: 'WiFi',
    ac: 'Air Conditioning',
    parking: 'Parking',
    washing_machine: 'Washing Machine',
    balcony: 'Balcony',
    geyser: 'Geyser',
};


export default function ListingPage({ params }: { params: { id: string } }) {
  const listing = sampleListings.find((l) => l.id === params.id);

  if (!listing) {
    notFound();
  }

  // A placeholder for user authentication status
  const isAuthenticated = false;

  return (
    <div className="container mx-auto px-4 py-8">
      <ImageGallery imageIds={listing.imageIds} />

      <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-3">
        <div className="md:col-span-2">
          <Card>
            <CardHeader>
              <div className="flex items-start justify-between">
                <div>
                    <Badge className="mb-2">{listing.propertyType.charAt(0).toUpperCase() + listing.propertyType.slice(1)}</Badge>
                    <CardTitle className="text-3xl">{listing.title}</CardTitle>
                    <div className="mt-2 flex items-center text-muted-foreground">
                        <MapPin className="mr-2 h-5 w-5" />
                        <span>{listing.location.address}</span>
                    </div>
                </div>
                 <div className="text-right">
                    <p className="text-3xl font-bold text-primary">৳{listing.price.toLocaleString('en-IN')}</p>
                    <p className="text-sm text-muted-foreground">/month</p>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <Separator className="my-4" />
              <div className="flex space-x-6 text-lg">
                <div className="flex items-center gap-2">
                  <BedDouble className="h-6 w-6 text-primary" />
                  <span>{listing.bedrooms} Bedroom{listing.bedrooms > 1 && 's'}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Bath className="h-6 w-6 text-primary" />
                  <span>{listing.bathrooms} Bathroom{listing.bathrooms > 1 && 's'}</span>
                </div>
              </div>
              <Separator className="my-4" />
              <div>
                <h3 className="text-xl font-semibold">Description</h3>
                <p className="mt-2 text-muted-foreground">{listing.description}</p>
              </div>
              <Separator className="my-4" />
              <div>
                <h3 className="text-xl font-semibold">Amenities</h3>
                <div className="mt-4 grid grid-cols-2 gap-4 md:grid-cols-3">
                  {listing.amenities.map((amenity) => {
                    const Icon = amenityIcons[amenity];
                    return (
                      <div key={amenity} className="flex items-center gap-2">
                        <Icon className="h-5 w-5 text-primary" />
                        <span>{amenityLabels[amenity]}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
        
        <div className="md:col-span-1">
          <Card className="sticky top-24">
            <CardHeader>
              <CardTitle>Contact Owner</CardTitle>
            </CardHeader>
            <CardContent>
              {isAuthenticated ? (
                <div className="space-y-4">
                    <p className="font-semibold text-lg">{listing.owner.name}</p>
                    <div className="flex items-center gap-3">
                        <Mail className="h-5 w-5 text-muted-foreground"/>
                        <a href={`mailto:${listing.owner.email}`} className="text-primary hover:underline">{listing.owner.email}</a>
                    </div>
                    <div className="flex items-center gap-3">
                        <Phone className="h-5 w-5 text-muted-foreground"/>
                        <a href={`tel:${listing.owner.phone}`} className="text-primary hover:underline">{listing.owner.phone}</a>
                    </div>
                    <Button className="w-full">Send Message</Button>
                </div>
              ) : (
                <div className="space-y-4 text-center">
                    <p className="text-muted-foreground">You need to be logged in to view contact details.</p>
                    <Button asChild className="w-full">
                      <Link href="/login">Login to Contact</Link>
                    </Button>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
