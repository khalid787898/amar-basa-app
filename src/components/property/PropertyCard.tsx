import Image from 'next/image';
import Link from 'next/link';
import { Bath, BedDouble, MapPin } from 'lucide-react';
import type { Listing } from '@/lib/types';
import { placeholderImages } from '@/lib/placeholder-images';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';

interface PropertyCardProps {
  listing: Listing;
}

export function PropertyCard({ listing }: PropertyCardProps) {
  const image = listing.imageIds?.length > 0 ? placeholderImages.find(p => p.id === listing.imageIds[0]) : null;

  return (
    <Card className="flex flex-col overflow-hidden transition-transform duration-300 hover:-translate-y-1 hover:shadow-xl">
      <Link href={`/listing/${listing.id}`} className="flex flex-col flex-grow">
        <CardHeader className="p-0">
          <div className="relative h-56 w-full">
            {image ? (
              <Image
                src={image.imageUrl}
                alt={listing.title}
                data-ai-hint={image.imageHint}
                fill
                className="object-cover"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-muted">
                <span className="text-muted-foreground">No Image</span>
              </div>
            )}
             <Badge className="absolute right-2 top-2 bg-accent text-accent-foreground">
              {listing.propertyType.charAt(0).toUpperCase() + listing.propertyType.slice(1)}
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="flex flex-grow flex-col p-4">
          <CardTitle className="mb-2 line-clamp-2 text-lg font-semibold">{listing.title}</CardTitle>
          <div className="flex items-center text-sm text-muted-foreground">
            <MapPin className="mr-1.5 h-4 w-4 flex-shrink-0" />
            <span>{listing.location.area}, {listing.location.city}</span>
          </div>
          <div className="mt-4 flex-grow" />
          <div className="flex items-center space-x-4 text-sm">
            <div className="flex items-center">
              <BedDouble className="mr-1.5 h-4 w-4 text-muted-foreground" />
              <span>{listing.bedrooms} {listing.bedrooms > 1 ? 'Beds' : 'Bed'}</span>
            </div>
            <div className="flex items-center">
              <Bath className="mr-1.5 h-4 w-4 text-muted-foreground" />
              <span>{listing.bathrooms} {listing.bathrooms > 1 ? 'Baths' : 'Bath'}</span>
            </div>
          </div>
        </CardContent>
        <CardFooter className="p-4 pt-0">
          <div className="text-lg font-bold text-primary">
            ৳{listing.price.toLocaleString('en-IN')}<span className="text-sm font-normal text-muted-foreground">/month</span>
          </div>
        </CardFooter>
      </Link>
    </Card>
  );
}
