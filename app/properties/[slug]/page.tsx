import { notFound } from 'next/navigation';
import Link from 'next/link';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import RequestViewingForm from '@/components/request-viewing-form';
import { properties } from '@/lib/property-data';
import { Bath, BedDouble, MapPin, Maximize2 } from 'lucide-react';

type PropertyDetailPageProps = {
  params: { slug: string };
};

export default function PropertyDetailPage({ params }: PropertyDetailPageProps) {
  const property = properties.find((item) => item.slug === params.slug);

  if (!property) {
    notFound();
  }

  return (
    <div className="space-y-10 pb-16">
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto w-full max-w-6xl px-4 py-10">
          <div className="flex flex-wrap items-center gap-2 text-sm text-slate-500">
            <Link href="/properties" className="hover:text-slate-900">
              Properti
            </Link>
            <span>/</span>
            <span className="text-slate-900">{property.title}</span>
          </div>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-6">
            <div>
              <Badge className="mb-3 bg-slate-900 text-white">
                {property.badge}
              </Badge>
              <h1 className="text-4xl font-semibold text-slate-900">
                {property.title}
              </h1>
              <div className="mt-2 flex items-center gap-2 text-sm text-slate-500">
                <MapPin className="h-4 w-4" />
                {property.location}
              </div>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
              <p className="text-sm text-slate-500">Harga sewa</p>
              <p className="text-2xl font-semibold text-slate-900">
                Rp {property.price.toLocaleString('id-ID')}
                <span className="text-sm font-normal text-slate-500">
                  /bulan
                </span>
              </p>
              <Button asChild className="mt-4 w-full">
                <Link href="#ajukan-survei">Ajukan Survei</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto grid w-full max-w-6xl gap-8 px-4 lg:grid-cols-[1.6fr_1fr]">
        <div className="space-y-6">
          <div className="grid gap-4 md:grid-cols-3">
            {property.images.map((image, index) => (
              <div
                key={image}
                className={`overflow-hidden rounded-2xl ${
                  index === 0 ? 'md:col-span-2 md:row-span-2' : ''
                }`}
              >
                <img
                  src={image}
                  alt={`${property.title} ${index + 1}`}
                  className="h-full w-full object-cover"
                />
              </div>
            ))}
          </div>
          <Card className="border-slate-200">
            <CardContent className="space-y-4 p-6">
              <div className="grid gap-4 md:grid-cols-3">
                <div className="flex items-center gap-2 text-sm text-slate-600">
                  <BedDouble className="h-4 w-4" />
                  {property.bedrooms} kamar tidur
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-600">
                  <Bath className="h-4 w-4" />
                  {property.bathrooms} kamar mandi
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-600">
                  <Maximize2 className="h-4 w-4" />
                  {property.area} m2
                </div>
              </div>
              <p className="text-sm text-slate-600">{property.description}</p>
              <div className="grid gap-3 md:grid-cols-3">
                <div className="rounded-lg border border-slate-200 p-4 text-sm">
                  <p className="text-slate-500">Deposit</p>
                  <p className="font-semibold text-slate-900">
                    Rp {property.deposit.toLocaleString('id-ID')}
                  </p>
                </div>
                <div className="rounded-lg border border-slate-200 p-4 text-sm">
                  <p className="text-slate-500">Minimal sewa</p>
                  <p className="font-semibold text-slate-900">
                    {property.minLease}
                  </p>
                </div>
                <div className="rounded-lg border border-slate-200 p-4 text-sm">
                  <p className="text-slate-500">Status</p>
                  <p className="font-semibold text-slate-900">
                    {property.furnished ? 'Furnished' : 'Non furnished'}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="border-slate-200">
            <CardContent className="space-y-3 p-6">
              <h2 className="text-xl font-semibold text-slate-900">
                Fasilitas utama
              </h2>
              <div className="flex flex-wrap gap-2">
                {property.facilities.map((facility) => (
                  <Badge key={facility} variant="secondary">
                    {facility}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
          <Card className="border-slate-200">
            <CardContent className="space-y-3 p-6">
              <h2 className="text-xl font-semibold text-slate-900">
                Lokasi
              </h2>
              <div className="flex h-48 items-center justify-center rounded-xl border border-dashed border-slate-300 bg-slate-50 text-sm text-slate-500">
                Placeholder peta lokasi
              </div>
            </CardContent>
          </Card>
        </div>
        <aside className="space-y-6">
          <Card id="ajukan-survei" className="border-slate-200">
            <CardContent className="space-y-4 p-6">
              <h2 className="text-xl font-semibold text-slate-900">
                Ajukan survei
              </h2>
              <p className="text-sm text-slate-600">
                Isi data di bawah, tim kami akan menghubungi Anda maksimal 1x24
                jam.
              </p>
              <RequestViewingForm propertyTitle={property.title} />
            </CardContent>
          </Card>
          <Card className="border-slate-200">
            <CardContent className="space-y-4 p-6">
              <h3 className="text-lg font-semibold text-slate-900">
                Butuh konsultasi?
              </h3>
              <p className="text-sm text-slate-600">
                Tim kami siap membantu Anda memilih hunian terbaik sesuai budget.
              </p>
              <Button variant="outline" className="w-full" asChild>
                <Link href="/contact">Hubungi tim</Link>
              </Button>
            </CardContent>
          </Card>
        </aside>
      </section>
    </div>
  );
}
