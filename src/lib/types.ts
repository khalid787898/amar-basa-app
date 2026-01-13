export type Amenity = 'wifi' | 'ac' | 'parking' | 'washing_machine' | 'balcony' | 'geyser';

export type PropertyType = 'apartment' | 'house' | 'mess';

export interface Listing {
  id: string;
  userId: string;
  title: string;
  description: string;
  location: {
    city: string;
    area: string;
    address: string;
    neighborhood?: string;
  };
  price: number;
  bedrooms: number;
  bathrooms: number;
  propertyType: PropertyType;
  amenities: Amenity[];
  imageIds: string[]; // Kept for consistency, but will be empty for now
  owner?: {
    name: string;
    email: string;
    phone: string;
  };
}
