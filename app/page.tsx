import Link from 'next/link';
import HeroSearch from '@/components/hero-search';
import PropertyCard from '@/components/property-card';
import FaqSection from '@/components/faq-section';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import {
  featuredProperties,
  heroImage,
  locations,
  testimonials,
} from '@/lib/property-data';
import {
  ArrowRight,
  BadgeCheck,
  CalendarCheck,
  Home,
  Star,
} from 'lucide-react';

export default function HomePage() {
  return (
    <div className="space-y-20 pb-16">
      <section className="relative overflow-hidden bg-slate-900 text-white">
        <div className="absolute inset-0">
          <img
            src={heroImage}
            alt="Hunian modern"
            className="h-full w-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/80 to-transparent" />
        </div>
        <div className="relative mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 pb-16 pt-20 md:pt-28">
          <Badge className="w-fit bg-white/10 text-white">
            2.500+ properti aktif
          </Badge>
          <h1 className="max-w-2xl text-4xl font-semibold leading-tight md:text-5xl">
            Temukan hunian sewa yang nyaman & aman
          </h1>
          <p className="max-w-2xl text-base text-slate-200 md:text-lg">
            Kurasi properti terbaik, proses survei cepat, dan informasi harga
            transparan untuk kebutuhan hunian Anda.
          </p>
          <HeroSearch />
          <div className="flex flex-wrap items-center gap-6 text-sm text-slate-200">
            <div className="flex items-center gap-2">
              <BadgeCheck className="h-4 w-4" />
              Legalitas jelas
            </div>
            <div className="flex items-center gap-2">
              <Star className="h-4 w-4" />
              Rating penghuni 4.8
            </div>
            <div className="flex items-center gap-2">
              <CalendarCheck className="h-4 w-4" />
              Jadwal survei fleksibel
            </div>
          </div>
        </div>
      </section>

      <section id="lokasi" className="mx-auto w-full max-w-6xl px-4">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase text-slate-500">
              Lokasi unggulan
            </p>
            <h2 className="text-3xl font-semibold">Pilihan area favorit</h2>
          </div>
          <Button variant="outline" asChild>
            <Link href="/properties">
              Lihat semua properti
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {locations.map((location) => (
            <Card key={location} className="border-slate-200">
              <CardContent className="flex items-center justify-between p-5">
                <div>
                  <p className="text-lg font-semibold text-slate-900">
                    {location}
                  </p>
                  <p className="text-sm text-slate-500">
                    50+ listing aktif
                  </p>
                </div>
                <Badge variant="secondary">Populer</Badge>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-4">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase text-slate-500">
              Properti pilihan
            </p>
            <h2 className="text-3xl font-semibold">
              Rekomendasi terbaik bulan ini
            </h2>
          </div>
          <Button asChild>
            <Link href="/properties">Cari Properti</Link>
          </Button>
        </div>
        <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featuredProperties.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>
      </section>

      <section id="cara-sewa" className="mx-auto w-full max-w-6xl px-4">
        <div className="grid gap-6 md:grid-cols-3">
          {[
            {
              title: 'Cari',
              description:
                'Gunakan filter lengkap untuk menemukan rumah, apartemen, atau kamar yang sesuai.',
              icon: Home,
            },
            {
              title: 'Jadwalkan',
              description:
                'Ajukan survei dan pilih waktu kunjungan. Tim kami akan konfirmasi dalam 1x24 jam.',
              icon: CalendarCheck,
            },
            {
              title: 'Sewa',
              description:
                'Tandatangani kontrak resmi dan nikmati proses pembayaran yang transparan.',
              icon: BadgeCheck,
            },
          ].map((step) => (
            <Card key={step.title} className="border-slate-200">
              <CardContent className="space-y-3 p-6">
                <step.icon className="h-8 w-8 text-slate-900" />
                <h3 className="text-xl font-semibold">{step.title}</h3>
                <p className="text-sm text-slate-600">{step.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-4">
        <div>
          <p className="text-sm font-semibold uppercase text-slate-500">
            Testimoni
          </p>
          <h2 className="text-3xl font-semibold">Dipercaya oleh penyewa</h2>
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {testimonials.map((testimonial) => (
            <Card key={testimonial.name} className="border-slate-200">
              <CardContent className="space-y-3 p-6">
                <div className="flex items-center gap-1 text-amber-500">
                  <Star className="h-4 w-4 fill-amber-500" />
                  <Star className="h-4 w-4 fill-amber-500" />
                  <Star className="h-4 w-4 fill-amber-500" />
                  <Star className="h-4 w-4 fill-amber-500" />
                  <Star className="h-4 w-4 fill-amber-500" />
                </div>
                <p className="text-sm text-slate-600">
                  {testimonial.quote}
                </p>
                <div>
                  <p className="font-semibold text-slate-900">
                    {testimonial.name}
                  </p>
                  <p className="text-xs text-slate-500">{testimonial.role}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="mx-auto w-full max-w-4xl px-4">
        <div className="text-center">
          <p className="text-sm font-semibold uppercase text-slate-500">
            Pertanyaan umum
          </p>
          <h2 className="text-3xl font-semibold">FAQ seputar sewa</h2>
        </div>
        <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <FaqSection />
        </div>
      </section>
    </div>
  );
}
