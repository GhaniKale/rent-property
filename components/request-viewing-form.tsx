'use client';

import * as React from 'react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';

type RequestViewingFormProps = {
  propertyTitle: string;
};

export default function RequestViewingForm({
  propertyTitle,
}: RequestViewingFormProps) {
  const [formData, setFormData] = React.useState({
    name: '',
    phone: '',
    date: '',
    notes: '',
  });

  const handleChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    toast.success('Permintaan survei terkirim', {
      description: `Properti: ${propertyTitle} | Nama: ${formData.name} | Tanggal: ${formData.date}`,
    });
    setFormData({ name: '', phone: '', date: '', notes: '' });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Input
        name="name"
        value={formData.name}
        onChange={handleChange}
        placeholder="Nama lengkap"
        required
      />
      <Input
        name="phone"
        value={formData.phone}
        onChange={handleChange}
        placeholder="Nomor HP"
        required
      />
      <Input
        name="date"
        type="date"
        value={formData.date}
        onChange={handleChange}
        required
      />
      <Textarea
        name="notes"
        value={formData.notes}
        onChange={handleChange}
        placeholder="Catatan tambahan"
        rows={4}
      />
      <Button type="submit" className="w-full">
        Ajukan Survei
      </Button>
    </form>
  );
}
