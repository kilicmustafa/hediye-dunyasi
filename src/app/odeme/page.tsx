'use client';

import { useState } from 'react';

export default function Odeme() {
  const [form, setForm] = useState({ name: '', phone: '', address: '', note: '' });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const cart = JSON.parse(localStorage.getItem('hediye-cart') || '[]');
    const order = {
      id: Date.now().toString(),
      ...form,
      items: cart,
      date: new Date().toISOString(),
      status: 'beklemede',
    };
    const orders = JSON.parse(localStorage.getItem('hediye-orders') || '[]');
    orders.push(order);
    localStorage.setItem('hediye-orders', JSON.stringify(orders));
    localStorage.removeItem('hediye-cart');
    alert('Siparişiniz alındı. IBAN ile ödeme yaptıktan sonra onaylanacaktır.');
    window.location.href = '/';
  };

  return (
    <div className="max-w-xl">
      <h1 className="text-3xl font-light mb-8">Sipariş Bilgileri</h1>
      <form onSubmit={submit} className="space-y-5">
        <input required placeholder="Ad Soyad" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full px-4 py-3 bg-white border border-beige rounded-xl" />
        <input required placeholder="Telefon" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="w-full px-4 py-3 bg-white border border-beige rounded-xl" />
        <textarea required placeholder="Adres" value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} className="w-full px-4 py-3 bg-white border border-beige rounded-xl h-24" />
        <textarea placeholder="Not (opsiyonel)" value={form.note} onChange={(e) => setForm({ ...form, note: e.target.value })} className="w-full px-4 py-3 bg-white border border-beige rounded-xl h-20" />
        <button type="submit" className="w-full py-4 bg-dark text-cream rounded-full">Siparişi Onayla</button>
      </form>

      <div className="mt-10 p-6 bg-white/60 rounded-2xl border border-beige/40 text-sm">
        <p className="font-medium mb-2">Ödeme (Havale / EFT)</p>
        <p>Banka: [Banka Adı]</p>
        <p>IBAN: TR00 0000 0000 0000 0000 0000 00</p>
        <p>Alıcı: Hediye Dünyası</p>
        <p className="mt-3 text-neutral-500">Sipariş numaranızı açıklamaya yazmayı unutmayın. Ödeme onaylandıktan sonra hazırlığa başlanır.</p>
      </div>
    </div>
  );
}
