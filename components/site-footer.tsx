import Link from 'next/link';
import { Mail, MapPin, PhoneCall } from 'lucide-react';

export default function SiteFooter() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto grid w-full max-w-6xl gap-8 px-4 py-10 md:grid-cols-[1.3fr_1fr_1fr]">
        <div className="space-y-3">
          <p className="font-display text-2xl text-slate-900">SewaHuni</p>
          <p className="text-sm text-slate-600">
            Platform sewa hunian terpercaya untuk rumah, apartemen, dan kamar
            dengan proses survei yang cepat dan transparan.
          </p>
          <div className="flex items-center gap-3 text-xs text-slate-600">
            <MapPin className="h-4 w-4" />
            Jl. Sudirman No. 21, Jakarta
          </div>
        </div>
        <div className="space-y-3 text-sm">
          <p className="font-semibold text-slate-900">Navigasi</p>
          <div className="flex flex-col gap-2 text-slate-600">
            <Link href="/properties">Properti</Link>
            <Link href="/contact">Kontak</Link>
            <Link href="#cara-sewa">Cara Sewa</Link>
            <Link href="#lokasi">Lokasi</Link>
          </div>
        </div>
        <div className="space-y-3 text-sm">
          <p className="font-semibold text-slate-900">Hubungi Kami</p>
          <div className="space-y-2 text-slate-600">
            <div className="flex items-center gap-2">
              <PhoneCall className="h-4 w-4" />
              <span>+62 812 3456 7890</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="h-4 w-4" />
              <span>support@sewahuni.id</span>
            </div>
            <p>Senin - Sabtu, 08.00 - 20.00 WIB</p>
          </div>
        </div>
      </div>
      <div className="border-t border-slate-100 py-4 text-center text-xs text-slate-500">
        2026 SewaHuni. Semua hak dilindungi.
      </div>
    </footer>
  );
}
