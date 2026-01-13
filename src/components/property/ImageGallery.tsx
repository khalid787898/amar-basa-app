'use client';

import { useState } from 'react';
import Image from 'next/image';
import { placeholderImages } from '@/lib/placeholder-images';
import { cn } from '@/lib/utils';
import { Card } from '../ui/card';

interface ImageGalleryProps {
  imageIds: string[];
}

export function ImageGallery({ imageIds }: ImageGalleryProps) {
  const images = imageIds.map(id => placeholderImages.find(p => p.id === id)).filter(Boolean);
  const [activeIndex, setActiveIndex] = useState(0);

  if (images.length === 0) {
    return (
      <div className="flex h-96 w-full items-center justify-center rounded-lg bg-muted">
        <p className="text-muted-foreground">No images available</p>
      </div>
    );
  }

  const activeImage = images[activeIndex];

  return (
    <div className="grid gap-4">
      <Card className="overflow-hidden rounded-lg">
        <div className="relative aspect-video w-full">
          {activeImage && (
            <Image
              src={activeImage.imageUrl}
              alt={activeImage.description}
              data-ai-hint={activeImage.imageHint}
              fill
              priority
              className="object-cover transition-transform duration-500 ease-in-out"
            />
          )}
        </div>
      </Card>
      {images.length > 1 && (
        <div className="grid grid-cols-4 gap-4 sm:grid-cols-6 md:grid-cols-8">
          {images.map((image, index) => image && (
            <button
              key={image.id}
              onClick={() => setActiveIndex(index)}
              className={cn(
                'overflow-hidden rounded-md focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2',
                index === activeIndex ? 'ring-2 ring-ring ring-offset-2' : ''
              )}
            >
              <div className="relative aspect-square w-full">
                <Image
                  src={image.imageUrl}
                  alt={image.description}
                  data-ai-hint={image.imageHint}
                  fill
                  className="object-cover transition-opacity hover:opacity-80"
                />
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
