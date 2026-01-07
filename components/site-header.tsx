import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { MapPin, PhoneCall } from 'lucide-react';

const navItems = [
  { label: 'Properti', href: '/properties' },
  { label: 'Lokasi', href: '#lokasi' },
  { label: 'Cara Sewa', href: '#cara-sewa' },
  { label: 'Kontak', href: '/contact' },
];

export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/80 backdrop-blur">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-4 py-4">
        <Link href="/" className="flex items-center gap-2 font-display text-xl">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-slate-900 text-white">
            SH
          </span>
          SewaHuni
        </Link>
        <nav className="hidden items-center gap-6 text-sm font-medium text-slate-600 md:flex">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className="hover:text-slate-900">
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <div className="hidden items-center gap-2 text-xs text-slate-500 lg:flex">
            <MapPin className="h-4 w-4" />
            30+ kota besar
            <span className="mx-2 h-4 w-px bg-slate-200" />
            <PhoneCall className="h-4 w-4" />
            24/7 support
          </div>
          <Button asChild className="hidden md:inline-flex">
            <Link href="/properties">Cari Properti</Link>
          </Button>
          <Button asChild size="sm" className="md:hidden">
            <Link href="/properties">Cari</Link>
          </Button>
        </div>
      </div>
      <div className="border-t border-slate-100 px-4 py-2 md:hidden">
        <div className="flex items-center gap-4 overflow-x-auto text-sm text-slate-600">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className="whitespace-nowrap">
              {item.label}
            </Link>
          ))}
        </div>
      </div>
    </header>
  );
}
