'use client';

import * as React from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { Switch } from '@/components/ui/switch';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import PropertyCard from '@/components/property-card';
import type { Property } from '@/lib/property-data';
import { SlidersHorizontal } from 'lucide-react';

type PropertiesClientProps = {
  properties: Property[];
};

export default function PropertiesClient({ properties }: PropertiesClientProps) {
  const [priceRange, setPriceRange] = React.useState([5, 35]);

  return (
    <div className="space-y-8">
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm md:p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
            <SlidersHorizontal className="h-4 w-4" />
            Filter Properti
          </div>
          <Button variant="outline" size="sm">
            Reset filter
          </Button>
        </div>
        <div className="mt-4 grid gap-4 md:grid-cols-4">
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Tipe
            </p>
            <Select>
              <SelectTrigger>
                <SelectValue placeholder="Semua tipe" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="rumah">Rumah</SelectItem>
                <SelectItem value="apartemen">Apartemen</SelectItem>
                <SelectItem value="kamar">Kamar</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Rentang harga (juta)
            </p>
            <Slider
              value={priceRange}
              onValueChange={setPriceRange}
              min={2}
              max={40}
              step={1}
            />
            <p className="text-xs text-slate-500">
              Rp {priceRange[0]} - {priceRange[1]} juta
            </p>
          </div>
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Kamar tidur
            </p>
            <Input placeholder="Contoh: 2" />
          </div>
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Kamar mandi
            </p>
            <Input placeholder="Contoh: 1" />
          </div>
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Furnished
            </p>
            <div className="flex items-center gap-3 rounded-md border border-slate-200 px-3 py-2">
              <Switch />
              <span className="text-sm text-slate-600">Ya</span>
            </div>
          </div>
        </div>
      </div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {properties.map((property) => (
          <PropertyCard key={property.id} property={property} />
        ))}
      </div>
    </div>
  );
}
