import { PropertyCard } from '@/components/property/PropertyCard';
import { SearchFilters } from '@/components/property/SearchFilters';
import { sampleListings } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { ListFilter } from 'lucide-react';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"


export default function SearchPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-4 flex items-center justify-between">
        <h1 className="text-3xl font-bold">Search Results</h1>
        <div className="md:hidden">
         <Sheet>
            <SheetTrigger asChild>
               <Button variant="outline" size="icon">
                <ListFilter className="h-4 w-4" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left">
              <SheetHeader>
                <SheetTitle>Filters</SheetTitle>
                 <SheetDescription>
                  Refine your search results.
                </SheetDescription>
              </SheetHeader>
              <div className="mt-4">
                 <SearchFilters />
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
      <div className="flex gap-8">
        <aside className="hidden w-1/4 md:block">
          <SearchFilters />
        </aside>
        <main className="w-full md:w-3/4">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {sampleListings.map((listing) => (
              <PropertyCard key={listing.id} listing={listing} />
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}
