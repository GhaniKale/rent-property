import PropertiesClient from '@/app/properties/properties-client';
import { properties } from '@/lib/property-data';

export default function PropertiesPage() {
  return (
    <div className="space-y-10 pb-16">
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto w-full max-w-6xl px-4 py-12">
          <p className="text-sm font-semibold uppercase text-slate-500">
            Listing Properti
          </p>
          <h1 className="text-4xl font-semibold text-slate-900">
            Pilih properti sesuai kebutuhan Anda
          </h1>
          <p className="mt-3 max-w-2xl text-sm text-slate-600">
            Filter berdasarkan tipe, harga, dan fasilitas untuk menemukan hunian
            ideal dengan proses survei yang cepat.
          </p>
        </div>
      </section>
      <section className="mx-auto w-full max-w-6xl px-4">
        <PropertiesClient properties={properties} />
      </section>
    </div>
  );
}
