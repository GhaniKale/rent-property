'use client';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Search } from 'lucide-react';

export default function HeroSearch() {
  return (
    <div className="rounded-2xl border border-white/20 bg-white/90 p-4 shadow-lg backdrop-blur md:p-6">
      <div className="grid gap-3 md:grid-cols-[1.2fr_1fr_0.8fr_0.8fr_auto]">
        <Select>
          <SelectTrigger className="bg-white">
            <SelectValue placeholder="Pilih lokasi" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="jakarta">Jakarta</SelectItem>
            <SelectItem value="bandung">Bandung</SelectItem>
            <SelectItem value="surabaya">Surabaya</SelectItem>
            <SelectItem value="yogyakarta">Yogyakarta</SelectItem>
            <SelectItem value="bali">Bali</SelectItem>
          </SelectContent>
        </Select>
        <Select>
          <SelectTrigger className="bg-white">
            <SelectValue placeholder="Tipe hunian" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="rumah">Rumah</SelectItem>
            <SelectItem value="apartemen">Apartemen</SelectItem>
            <SelectItem value="kamar">Kamar</SelectItem>
          </SelectContent>
        </Select>
        <Input type="number" placeholder="Harga max (Rp)" />
        <Select>
          <SelectTrigger className="bg-white">
            <SelectValue placeholder="Durasi sewa" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="bulanan">Bulanan</SelectItem>
            <SelectItem value="tahunan">Tahunan</SelectItem>
          </SelectContent>
        </Select>
        <Button className="w-full gap-2">
          <Search className="h-4 w-4" />
          Cari
        </Button>
      </div>
    </div>
  );
}
