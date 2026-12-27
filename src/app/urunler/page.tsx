'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { getProducts, Product } from '@/lib/store';

export default function Urunler() {
  const [products, setProducts] = useState<Product[]>([]);
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('Tümü');

  useEffect(() => {
    setProducts(getProducts());
  }, []);

  const categories = ['Tümü', ...Array.from(new Set(products.map((p) => p.category)))];
  const filtered = products.filter((p) => {
    const matchCat = category === 'Tümü' || p.category === category;
    const matchQuery = p.name.toLowerCase().includes(query.toLowerCase());
    return matchCat && matchQuery;
  });

  return (
    <div>
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <div>
          <h1 className="text-3xl font-light">Ürünler</h1>
          <p className="text-neutral-500 text-sm mt-1">{filtered.length} ürün</p>
        </div>
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Ürün ara..."
          className="px-4 py-3 bg-white border border-beige rounded-xl w-full md:w-64"
        />
      </div>

      <div className="flex gap-2 mb-8 overflow-x-auto pb-2">
        {categories.map((c) => (
          <button
            key={c}
            onClick={() => setCategory(c)}
            className={`px-4 py-2 rounded-full text-sm whitespace-nowrap ${category === c ? 'bg-dark text-cream' : 'bg-beige/50'}`}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {filtered.map((p) => (
          <Link key={p.id} href={`/urun/${p.id}`} className="group">
            <div className="aspect-square bg-beige/30 rounded-2xl overflow-hidden mb-4 relative">
              <img src={p.image} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
              {p.stock < 5 && <span className="absolute top-3 left-3 bg-white/90 text-xs px-2 py-1 rounded-full">Son {p.stock}</span>}
            </div>
            <h3 className="font-medium">{p.name}</h3>
            <div className="flex justify-between items-center mt-1">
              <p className="text-neutral-600">{p.price} TL</p>
              {p.personalized && <span className="text-xs text-accent">Kişiye özel</span>}
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
