import Link from 'next/link';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { BedDouble, Bath, Maximize2, MapPin } from 'lucide-react';
import type { Property } from '@/lib/property-data';

type PropertyCardProps = {
  property: Property;
};

export default function PropertyCard({ property }: PropertyCardProps) {
  return (
    <Card className="group overflow-hidden border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
      <div className="relative h-48 overflow-hidden">
        <img
          src={property.images[0]}
          alt={property.title}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
        <Badge className="absolute left-4 top-4 bg-white text-slate-900">
          {property.badge}
        </Badge>
      </div>
      <CardContent className="space-y-3 p-5">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            {property.type}
          </p>
          <h3 className="text-lg font-semibold text-slate-900">
            {property.title}
          </h3>
          <div className="mt-1 flex items-center gap-2 text-sm text-slate-500">
            <MapPin className="h-4 w-4" />
            {property.location}
          </div>
        </div>
        <div className="flex items-end justify-between">
          <div>
            <p className="text-sm text-slate-500">Mulai dari</p>
            <p className="text-xl font-semibold text-slate-900">
              Rp {property.price.toLocaleString('id-ID')}
              <span className="text-sm font-normal text-slate-500">/bulan</span>
            </p>
          </div>
          <Link
            href={`/properties/${property.slug}`}
            className="text-sm font-semibold text-slate-900 underline-offset-4 hover:underline"
          >
            Detail
          </Link>
        </div>
        <div className="grid grid-cols-3 gap-2 border-t border-slate-100 pt-3 text-xs text-slate-600">
          <div className="flex items-center gap-1">
            <BedDouble className="h-4 w-4" />
            {property.bedrooms} KT
          </div>
          <div className="flex items-center gap-1">
            <Bath className="h-4 w-4" />
            {property.bathrooms} KM
          </div>
          <div className="flex items-center gap-1">
            <Maximize2 className="h-4 w-4" />
            {property.area} m2
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
