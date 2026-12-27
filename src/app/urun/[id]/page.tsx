'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';

export default function UrunDetay() {
  const params = useParams();
  const id = params.id as string;
  const [product, setProduct] = useState<any>(null);
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');

  useEffect(() => {
    const saved = localStorage.getItem('hediye-products');
    const products = saved ? JSON.parse(saved) : [];
    const found = products.find((p: any) => p.id === id) || {
      id: '1',
      name: 'Örnek Ürün',
      price: 249,
      image: 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=800&q=80',
      description: 'Kişiye özel tasarım.',
      personalized: true,
    };
    setProduct(found);
  }, [id]);

  const addToCart = () => {
    const cart = JSON.parse(localStorage.getItem('hediye-cart') || '[]');
    cart.push({ ...product, customName: name, customMessage: message, qty: 1 });
    localStorage.setItem('hediye-cart', JSON.stringify(cart));
    alert('Sepete eklendi');
  };

  if (!product) return <div>Yükleniyor...</div>;

  return (
    <div className="grid md:grid-cols-2 gap-12">
      <div className="aspect-square bg-beige/30 rounded-2xl overflow-hidden">
        <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
      </div>
      <div>
        <h1 className="text-3xl font-light">{product.name}</h1>
        <p className="text-2xl mt-2">{product.price} TL</p>
        <p className="mt-6 text-neutral-600 leading-relaxed">{product.description}</p>

        {product.personalized && (
          <div className="mt-8 space-y-4">
            <div>
              <label className="text-sm text-neutral-500">İsim / Metin</label>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full mt-1 px-4 py-3 bg-white border border-beige rounded-xl outline-none focus:border-accent"
                placeholder="Örn: Ayşe"
              />
            </div>
            <div>
              <label className="text-sm text-neutral-500">Kısa Mesaj (opsiyonel)</label>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full mt-1 px-4 py-3 bg-white border border-beige rounded-xl outline-none focus:border-accent h-24"
                placeholder="Kaligrafi için not..."
              />
            </div>
          </div>
        )}

        <button
          onClick={addToCart}
          className="mt-8 w-full py-4 bg-dark text-cream rounded-full hover:bg-neutral-800 transition"
        >
          Sepete Ekle
        </button>
      </div>
    </div>
  );
}
