'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { getProducts, Product, CartItem } from '@/lib/store';

export default function UrunDetay() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;
  const [product, setProduct] = useState<Product | null>(null);
  const [qty, setQty] = useState(1);
  const [customName, setCustomName] = useState('');
  const [customMessage, setCustomMessage] = useState('');
  const [added, setAdded] = useState(false);

  useEffect(() => {
    const products = getProducts();
    const found = products.find((p) => p.id === id);
    setProduct(found || null);
  }, [id]);

  const addToCart = () => {
    if (!product) return;
    const cart: CartItem[] = JSON.parse(localStorage.getItem('hediye-cart') || '[]');
    const existing = cart.findIndex((i) => i.id === product.id && i.customName === customName);
    if (existing >= 0) {
      cart[existing].qty += qty;
    } else {
      cart.push({ ...product, qty, customName, customMessage });
    }
    localStorage.setItem('hediye-cart', JSON.stringify(cart));
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  if (!product) return <div className="py-20 text-center text-neutral-500">Ürün bulunamadı</div>;

  return (
    <div className="grid md:grid-cols-2 gap-12">
      <div className="aspect-square bg-beige/30 rounded-2xl overflow-hidden">
        <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
      </div>
      <div>
        <p className="text-sm text-accent mb-2">{product.category}</p>
        <h1 className="text-3xl font-light">{product.name}</h1>
        <p className="text-2xl mt-3">{product.price} TL</p>
        <p className="mt-6 text-neutral-600 leading-relaxed">{product.description}</p>
        <p className="mt-4 text-sm text-neutral-500">Stok: {product.stock} adet</p>

        {product.personalized && (
          <div className="mt-8 space-y-4">
            <div>
              <label className="text-sm text-neutral-500">İsim / Metin</label>
              <input value={customName} onChange={(e) => setCustomName(e.target.value)} className="w-full mt-1 px-4 py-3 bg-white border border-beige rounded-xl" placeholder="Örn: Ayşe" />
            </div>
            <div>
              <label className="text-sm text-neutral-500">Kısa Mesaj</label>
              <textarea value={customMessage} onChange={(e) => setCustomMessage(e.target.value)} className="w-full mt-1 px-4 py-3 bg-white border border-beige rounded-xl h-24" placeholder="Kaligrafi için not..." />
            </div>
          </div>
        )}

        <div className="flex items-center gap-4 mt-8">
          <div className="flex items-center border border-beige rounded-xl">
            <button type="button" onClick={() => setQty(Math.max(1, qty - 1))} className="px-4 py-3">−</button>
            <span className="px-3">{qty}</span>
            <button type="button" onClick={() => setQty(Math.min(product.stock, qty + 1))} className="px-4 py-3">+</button>
          </div>
          <button onClick={addToCart} className="flex-1 py-4 bg-dark text-cream rounded-full hover:bg-neutral-800 transition">
            {added ? 'Eklendi ✓' : 'Sepete Ekle'}
          </button>
        </div>
      </div>
    </div>
  );
}
