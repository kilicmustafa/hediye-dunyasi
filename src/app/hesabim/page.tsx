'use client';

import { useEffect, useState } from 'react';

export default function Hesabim() {
  const [user, setUser] = useState<any>(null);
  const [orders, setOrders] = useState<any[]>([]);

  useEffect(() => {
    const u = localStorage.getItem('hediye-user');
    if (!u) {
      window.location.href = '/giris';
      return;
    }
    setUser(JSON.parse(u));
    const all = JSON.parse(localStorage.getItem('hediye-orders') || '[]');
    setOrders(all.filter((o: any) => o.email === JSON.parse(u).email));
  }, []);

  if (!user) return null;

  return (
    <div>
      <h1 className="text-3xl font-light mb-2">Merhaba, {user.name}</h1>
      <p className="text-neutral-500 mb-10">{user.email}</p>

      <h2 className="text-xl font-medium mb-4">Siparişlerim</h2>
      {orders.length === 0 ? (
        <p className="text-neutral-500">Henüz siparişin yok.</p>
      ) : (
        <div className="space-y-4">
          {orders.map((o) => (
            <div key={o.id} className="bg-white/60 rounded-2xl p-5 border border-beige/40">
              <div className="flex justify-between text-sm">
                <span>#{o.id.slice(-6)}</span>
                <span className="capitalize">{o.status}</span>
              </div>
              <p className="mt-2">{o.items?.length} ürün · {new Date(o.date).toLocaleDateString('tr-TR')}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
