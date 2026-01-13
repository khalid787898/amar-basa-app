'use client';

import { sampleListings } from '@/lib/data';
import { notFound, useRouter } from 'next/navigation';
import { ImageGallery } from '@/components/property/ImageGallery';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Button } from '@/components/ui/button';
import { MapPin, BedDouble, Bath, Wifi, Wind, Car, WashingMachine, RectangleVertical, Droplets, Phone, Mail } from 'lucide-react';
import type { Amenity, Listing as ListingType } from '@/lib/types';
import Link from 'next/link';
import { FirebaseClientProvider, useDoc, useFirestore, useUser, useMemoFirebase } from '@/firebase';
import { doc } from 'firebase/firestore';
import { Skeleton } from '@/components/ui/skeleton';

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

function ListingPageContent({ params }: { params: { id: string } }) {
  const firestore = useFirestore();
  const listingRef = useMemoFirebase(() => doc(firestore, 'propertyListings', params.id), [firestore, params.id]);
  const { data: listing, isLoading, error } = useDoc<ListingType>(listingRef);
  const { user: currentUser } = useUser();

  const router = useRouter();

  if (isLoading) {
    return (
       <div className="container mx-auto px-4 py-8">
        <Skeleton className="h-[50vh] w-full rounded-lg" />
        <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-3">
          <div className="md:col-span-2 space-y-6">
            <Skeleton className="h-16 w-3/4" />
            <Skeleton className="h-8 w-1/2" />
            <Skeleton className="h-24 w-full" />
          </div>
          <div className="md:col-span-1">
             <Skeleton className="h-48 w-full" />
          </div>
        </div>
      </div>
    );
  }

  if (!listing) {
    notFound();
  }
  
  const isAuthenticated = !!currentUser;
  
  // Fake owner data for now, will connect to users collection later
  const owner = {
    name: 'Property Owner',
    email: 'owner@example.com',
    phone: '+8801xxxxxxxxx'
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <ImageGallery imageIds={listing.imageIds || []} />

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
                    const Icon = amenityIcons[amenity as Amenity];
                    return (
                      <div key={amenity} className="flex items-center gap-2">
                       {Icon && <Icon className="h-5 w-5 text-primary" />}
                        <span>{amenityLabels[amenity as Amenity]}</span>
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
                    <p className="font-semibold text-lg">{owner.name}</p>
                    <div className="flex items-center gap-3">
                        <Mail className="h-5 w-5 text-muted-foreground"/>
                        <a href={`mailto:${owner.email}`} className="text-primary hover:underline">{owner.email}</a>
                    </div>
                    <div className="flex items-center gap-3">
                        <Phone className="h-5 w-5 text-muted-foreground"/>
                        <a href={`tel:${owner.phone}`} className="text-primary hover:underline">{owner.phone}</a>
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

export default function ListingPage({ params }: { params: { id: string } }) {
  return (
    <FirebaseClientProvider>
      <ListingPageContent params={params} />
    </FirebaseClientProvider>
  )
}
