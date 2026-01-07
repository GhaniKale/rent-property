import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function NotFound() {
  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col items-center gap-4 px-4 py-20 text-center">
      <p className="text-sm font-semibold uppercase text-slate-500">
        Halaman tidak ditemukan
      </p>
      <h1 className="text-4xl font-semibold text-slate-900">
        Sepertinya halaman ini tidak tersedia
      </h1>
      <p className="text-sm text-slate-600">
        Coba kembali ke beranda atau cari properti yang tersedia.
      </p>
      <div className="flex flex-wrap justify-center gap-3">
        <Button asChild>
          <Link href="/">Kembali ke beranda</Link>
        </Button>
        <Button asChild variant="outline">
          <Link href="/properties">Lihat properti</Link>
        </Button>
      </div>
    </div>
  );
}
