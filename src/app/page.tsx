import Image from 'next/image';
import Link from 'next/link';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Search } from 'lucide-react';
import { PropertyCard } from '@/components/property/PropertyCard';
import { sampleListings } from '@/lib/data';
import { placeholderImages } from '@/lib/placeholder-images';

export default function Home() {
  const heroImage = placeholderImages.find(p => p.id === 'hero-image');

  return (
    <>
      <section className="relative h-[60vh] min-h-[400px] text-white">
        {heroImage && (
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            data-ai-hint={heroImage.imageHint}
            fill
            className="object-cover"
            priority
          />
        )}
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 flex h-full flex-col items-center justify-center text-center">
          <h1 className="text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl">
            Find Your <span className="text-accent">Amar Basa</span>
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-primary-foreground md:text-xl">
            Discover the perfect housing or mess option that fits your life.
          </p>
          <form
            action="/search"
            className="mt-8 w-full max-w-2xl rounded-full bg-white p-2 shadow-lg sm:flex sm:items-center sm:gap-2"
          >
            <div className="relative flex-grow">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" size={20} />
              <Input
                type="search"
                name="query"
                placeholder="Search by city, area, or neighborhood..."
                className="w-full rounded-full border-0 bg-transparent pl-12 text-base text-foreground focus-visible:ring-0"
              />
            </div>
            <Button type="submit" size="lg" className="mt-2 w-full rounded-full sm:mt-0 sm:w-auto">
              Search
            </Button>
          </form>
        </div>
      </section>

      <section className="py-12 md:py-20">
        <div className="container mx-auto px-4">
          <div className="mb-8 flex items-baseline justify-between">
            <h2 className="text-3xl font-bold text-foreground">Featured Listings</h2>
            <Link href="/search" className="text-sm font-semibold text-primary hover:text-primary/80">
              View all &rarr;
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {sampleListings.slice(0, 4).map((listing) => (
              <PropertyCard key={listing.id} listing={listing} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
