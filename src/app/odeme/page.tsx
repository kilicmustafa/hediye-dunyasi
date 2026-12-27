'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function Odeme() {
  const [form, setForm] = useState({ name: '', phone: '', address: '', note: '', email: '' });
  const [method, setMethod] = useState<'card' | 'iban'>('card');
  const [card, setCard] = useState({ number: '', expiry: '', cvc: '', name: '' });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const u = localStorage.getItem('hediye-user');
    if (u) {
      const user = JSON.parse(u);
      setForm((f) => ({ ...f, name: user.name || '', email: user.email || '' }));
    }
  }, []);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      const cart = JSON.parse(localStorage.getItem('hediye-cart') || '[]');
      const order = {
        id: Date.now().toString(),
        ...form,
        items: cart,
        date: new Date().toISOString(),
        status: method === 'card' ? 'ödendi' : 'beklemede',
        paymentMethod: method === 'card' ? 'Kredi Kartı' : 'Havale/EFT',
      };
      const orders = JSON.parse(localStorage.getItem('hediye-orders') || '[]');
      orders.push(order);
      localStorage.setItem('hediye-orders', JSON.stringify(orders));
      localStorage.removeItem('hediye-cart');
      setLoading(false);
      setSuccess(true);
    }, 1400);
  };

  if (success) {
    return (
      <div className="max-w-md mx-auto text-center py-16">
        <div className="w-16 h-16 bg-green-100 text-green-700 rounded-full flex items-center justify-center mx-auto text-2xl mb-6">✓</div>
        <h1 className="text-2xl font-light">Siparişiniz alındı</h1>
        <p className="text-neutral-500 mt-3">
          {method === 'card' ? 'Ödemeniz başarıyla alındı. Siparişiniz hazırlanmaya başlandı.' : 'Havale bilgileri e-posta ile gönderildi. Ödeme onaylandıktan sonra hazırlığa başlanır.'}
        </p>
        <button onClick={() => router.push('/hesabim')} className="mt-8 px-8 py-3 bg-dark text-cream rounded-full text-sm">Siparişlerime Git</button>
      </div>
    );
  }

  return (
    <div className="max-w-xl">
      <h1 className="text-3xl font-light mb-8">Ödeme</h1>

      <div className="flex gap-3 mb-6 text-sm">
        <button type="button" onClick={() => setMethod('card')} className={`flex-1 py-3 rounded-xl border ${method === 'card' ? 'border-dark bg-white' : 'border-beige'}`}>Kredi / Banka Kartı</button>
        <button type="button" onClick={() => setMethod('iban')} className={`flex-1 py-3 rounded-xl border ${method === 'iban' ? 'border-dark bg-white' : 'border-beige'}`}>Havale / EFT</button>
      </div>

      <form onSubmit={submit} className="space-y-5">
        <input required placeholder="Ad Soyad" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full px-4 py-3 bg-white border border-beige rounded-xl" />
        <input required type="email" placeholder="E-posta" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full px-4 py-3 bg-white border border-beige rounded-xl" />
        <input required placeholder="Telefon" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="w-full px-4 py-3 bg-white border border-beige rounded-xl" />
        <textarea required placeholder="Teslimat adresi" value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} className="w-full px-4 py-3 bg-white border border-beige rounded-xl h-24" />
        <textarea placeholder="Sipariş notu" value={form.note} onChange={(e) => setForm({ ...form, note: e.target.value })} className="w-full px-4 py-3 bg-white border border-beige rounded-xl h-20" />

        {method === 'card' && (
          <div className="space-y-4 pt-2">
            <input required placeholder="Kart üzerindeki isim" value={card.name} onChange={(e) => setCard({ ...card, name: e.target.value })} className="w-full px-4 py-3 bg-white border border-beige rounded-xl" />
            <input required placeholder="Kart numarası" value={card.number} onChange={(e) => setCard({ ...card, number: e.target.value })} className="w-full px-4 py-3 bg-white border border-beige rounded-xl" />
            <div className="grid grid-cols-2 gap-4">
              <input required placeholder="AA/YY" value={card.expiry} onChange={(e) => setCard({ ...card, expiry: e.target.value })} className="px-4 py-3 bg-white border border-beige rounded-xl" />
              <input required placeholder="CVC" value={card.cvc} onChange={(e) => setCard({ ...card, cvc: e.target.value })} className="px-4 py-3 bg-white border border-beige rounded-xl" />
            </div>
            <p className="text-xs text-neutral-400">Demo amaçlıdır. Gerçek ödeme için iyzico / PayTR entegrasyonu eklenecek.</p>
          </div>
        )}

        {method === 'iban' && (
          <div className="p-5 bg-white/60 rounded-2xl border border-beige/40 text-sm space-y-1">
            <p className="font-medium">Havale Bilgileri</p>
            <p>Banka: Ziraat Bankası</p>
            <p>IBAN: TR12 0001 0001 0000 0000 0000 01</p>
            <p>Alıcı: Hediye Dünyası</p>
            <p className="text-neutral-500 mt-2">Açıklamaya sipariş numaranızı yazın.</p>
          </div>
        )}

        <button type="submit" disabled={loading} className="w-full py-4 bg-dark text-cream rounded-full disabled:opacity-60">
          {loading ? 'İşleniyor...' : 'Siparişi Onayla'}
        </button>
      </form>
    </div>
  );
}
