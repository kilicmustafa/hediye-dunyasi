'use client';

import { useEffect, useState } from 'react';

type Product = {
  id: string;
  name: string;
  price: number;
  image: string;
  description: string;
  personalized?: boolean;
};

const defaultProducts: Product[] = [
  {
    id: '1',
    name: 'İsme Özel Seramik Kupa',
    price: 249,
    image: 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=600&q=80',
    description: 'El yapımı seramik kupa üzerine isim veya kısa mesaj.',
    personalized: true,
  },
  {
    id: '2',
    name: 'Kaligrafi Tablo',
    price: 399,
    image: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?w=600&q=80',
    description: 'Özel kaligrafi çalışması, çerçeveli.',
    personalized: true,
  },
  {
    id: '3',
    name: 'Doğum Günü Hediye Seti',
    price: 189,
    image: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=600&q=80',
    description: 'Minimal ambalajlı küçük hediye seti.',
  },
];

export default function Urunler() {
  const [products, setProducts] = useState<Product[]>(defaultProducts);

  useEffect(() => {
    const saved = localStorage.getItem('hediye-products');
    if (saved) setProducts(JSON.parse(saved));
  }, []);

  return (
    <div>
      <h1 className="text-3xl font-light mb-10">Ürünler</h1>
      <div className="grid md:grid-cols-3 gap-8">
        {products.map((p) => (
          <a key={p.id} href={`/urun/${p.id}`} className="group">
            <div className="aspect-square bg-beige/30 rounded-2xl overflow-hidden mb-4">
              <img src={p.image} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
            </div>
            <h3 className="font-medium">{p.name}</h3>
            <p className="text-neutral-500 text-sm mt-1">{p.price} TL</p>
            {p.personalized && <span className="text-xs text-accent mt-1 inline-block">Kişiye özel</span>}
          </a>
        ))}
      </div>
    </div>
  );
}
