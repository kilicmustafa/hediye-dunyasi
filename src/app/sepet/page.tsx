'use client';

import { useEffect, useState } from 'react';

export default function Sepet() {
  const [cart, setCart] = useState<any[]>([]);
  const [code, setCode] = useState('');
  const [discount, setDiscount] = useState(0);

  useEffect(() => {
    const saved = localStorage.getItem('hediye-cart');
    if (saved) setCart(JSON.parse(saved));
  }, []);

  const total = cart.reduce((sum, item) => sum + item.price * (item.qty || 1), 0);
  const final = Math.max(0, total - discount);

  const applyCode = () => {
    const codes = JSON.parse(localStorage.getItem('hediye-codes') || '[]');
    const found = codes.find((c: any) => c.code.toUpperCase() === code.toUpperCase());
    if (found) {
      setDiscount(found.amount || Math.round(total * (found.percent / 100)));
      alert('Kod uygulandı');
    } else {
      alert('Geçersiz kod');
    }
  };

  return (
    <div>
      <h1 className="text-3xl font-light mb-10">Sepet</h1>
      {cart.length === 0 ? (
        <p className="text-neutral-500">Sepetiniz boş.</p>
      ) : (
        <div className="space-y-6">
          {cart.map((item, i) => (
            <div key={i} className="flex gap-4 bg-white/60 rounded-2xl p-4 border border-beige/40">
              <img src={item.image} alt="" className="w-20 h-20 object-cover rounded-xl" />
              <div className="flex-1">
                <h3>{item.name}</h3>
                {item.customName && <p className="text-sm text-neutral-500">İsim: {item.customName}</p>}
                <p className="mt-1">{item.price} TL</p>
              </div>
            </div>
          ))}

          <div className="flex gap-3">
            <input
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder="Kampanya kodu"
              className="flex-1 px-4 py-3 bg-white border border-beige rounded-xl"
            />
            <button onClick={applyCode} className="px-6 py-3 bg-beige rounded-xl">Uygula</button>
          </div>

          <div className="text-right text-lg">
            {discount > 0 && <p className="text-sm text-accent">İndirim: -{discount} TL</p>}
            <p>Toplam: {final} TL</p>
          </div>

          <a href="/odeme" className="block text-center py-4 bg-dark text-cream rounded-full">
            Siparişi Tamamla
          </a>
        </div>
      )}
    </div>
  );
}
