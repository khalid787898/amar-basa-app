'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { Slider } from '@/components/ui/slider';
import { useState } from 'react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from '../ui/button';


export function SearchFilters() {
  const [priceRange, setPriceRange] = useState([5000, 100000]);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Filters</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-2">
          <Label>Property Type</Label>
          <div className="space-y-2">
            {['Apartment', 'House', 'Mess'].map((type) => (
              <div key={type} className="flex items-center space-x-2">
                <Checkbox id={`type-${type.toLowerCase()}`} />
                <Label htmlFor={`type-${type.toLowerCase()}`} className="font-normal">{type}</Label>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="price-range">Price Range (৳{priceRange[0]} - ৳{priceRange[1]})</Label>
          <Slider
            id="price-range"
            min={0}
            max={150000}
            step={1000}
            value={priceRange}
            onValueChange={setPriceRange}
            className="mt-4"
          />
        </div>

        <div className="space-y-2">
          <Label>Bedrooms</Label>
          <Select>
            <SelectTrigger>
              <SelectValue placeholder="Any" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="any">Any</SelectItem>
              <SelectItem value="1">1</SelectItem>
              <SelectItem value="2">2</SelectItem>
              <SelectItem value="3">3</SelectItem>
              <SelectItem value="4">4+</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label>Amenities</Label>
          <div className="space-y-2">
            {['WiFi', 'AC', 'Parking', 'Washing Machine', 'Balcony', 'Geyser'].map((amenity) => (
              <div key={amenity} className="flex items-center space-x-2">
                <Checkbox id={`amenity-${amenity.toLowerCase().replace(' ', '-')}`} />
                <Label htmlFor={`amenity-${amenity.toLowerCase().replace(' ', '-')}`} className="font-normal">{amenity}</Label>
              </div>
            ))}
          </div>
        </div>

        <Button className="w-full">Apply Filters</Button>
      </CardContent>
    </Card>
  );
}
