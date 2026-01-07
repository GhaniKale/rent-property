import Link from 'next/link';
import ContactForm from '@/components/contact-form';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Mail, MapPin, PhoneCall } from 'lucide-react';

export default function ContactPage() {
  return (
    <div className="space-y-10 pb-16">
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto w-full max-w-6xl px-4 py-12">
          <p className="text-sm font-semibold uppercase text-slate-500">
            Kontak Kami
          </p>
          <h1 className="text-4xl font-semibold text-slate-900">
            Konsultasi kebutuhan hunian Anda
          </h1>
          <p className="mt-3 max-w-2xl text-sm text-slate-600">
            Tim kami siap membantu mencari rumah, apartemen, atau kamar terbaik
            sesuai kebutuhan Anda.
          </p>
        </div>
      </section>

      <section className="mx-auto grid w-full max-w-6xl gap-8 px-4 lg:grid-cols-[1.2fr_0.8fr]">
        <Card className="border-slate-200">
          <CardContent className="space-y-6 p-6">
            <div>
              <h2 className="text-2xl font-semibold text-slate-900">
                Kirim pesan
              </h2>
              <p className="text-sm text-slate-600">
                Kami akan menghubungi Anda maksimal 1x24 jam.
              </p>
            </div>
            <ContactForm />
          </CardContent>
        </Card>
        <div className="space-y-4">
          <Card className="border-slate-200">
            <CardContent className="space-y-3 p-6 text-sm text-slate-600">
              <div className="flex items-center gap-2 text-slate-900">
                <MapPin className="h-4 w-4" />
                Kantor pusat
              </div>
              <p>Jl. Jend. Sudirman No. 21, Jakarta</p>
              <div className="flex items-center gap-2 text-slate-900">
                <Mail className="h-4 w-4" />
                support@sewahuni.id
              </div>
              <div className="flex items-center gap-2 text-slate-900">
                <PhoneCall className="h-4 w-4" />
                +62 812 3456 7890
              </div>
            </CardContent>
          </Card>
          <Card className="border-slate-200">
            <CardContent className="space-y-4 p-6">
              <h3 className="text-lg font-semibold text-slate-900">
                Chat cepat via WhatsApp
              </h3>
              <p className="text-sm text-slate-600">
                Gunakan WhatsApp untuk tanya ketersediaan unit dengan cepat.
              </p>
              <Button className="w-full" asChild>
                <Link href="#">Buka WhatsApp</Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
