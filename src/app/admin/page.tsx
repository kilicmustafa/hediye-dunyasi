'use client';

import { useEffect, useState } from 'react';

const ADMIN_PASSWORD = 'hediye2026'; // Değiştirilebilir

export default function Admin() {
  const [authed, setAuthed] = useState(false);
  const [pass, setPass] = useState('');
  const [tab, setTab] = useState<'urun' | 'siparis' | 'kod'>('urun');
  const [products, setProducts] = useState<any[]>([]);
  const [orders, setOrders] = useState<any[]>([]);
  const [codes, setCodes] = useState<any[]>([]);
  const [newProduct, setNewProduct] = useState({ name: '', price: '', image: '', description: '', personalized: false });
  const [newCode, setNewCode] = useState({ code: '', amount: '', percent: '' });

  useEffect(() => {
    if (sessionStorage.getItem('hediye-admin') === 'ok') setAuthed(true);
    setProducts(JSON.parse(localStorage.getItem('hediye-products') || '[]'));
    setOrders(JSON.parse(localStorage.getItem('hediye-orders') || '[]'));
    setCodes(JSON.parse(localStorage.getItem('hediye-codes') || '[]'));
  }, []);

  const login = (e: React.FormEvent) => {
    e.preventDefault();
    if (pass === ADMIN_PASSWORD) {
      sessionStorage.setItem('hediye-admin', 'ok');
      setAuthed(true);
    } else {
      alert('Hatalı şifre');
    }
  };

  const saveProducts = (list: any[]) => {
    setProducts(list);
    localStorage.setItem('hediye-products', JSON.stringify(list));
  };

  const addProduct = () => {
    if (!newProduct.name || !newProduct.price) return;
    const product = {
      id: Date.now().toString(),
      name: newProduct.name,
      price: Number(newProduct.price),
      image: newProduct.image || 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=600&q=80',
      description: newProduct.description,
      personalized: newProduct.personalized,
    };
    saveProducts([...products, product]);
    setNewProduct({ name: '', price: '', image: '', description: '', personalized: false });
    alert('Ürün eklendi');
  };

  const addCode = () => {
    if (!newCode.code) return;
    const code = { code: newCode.code.toUpperCase(), amount: Number(newCode.amount) || 0, percent: Number(newCode.percent) || 0 };
    const list = [...codes, code];
    setCodes(list);
    localStorage.setItem('hediye-codes', JSON.stringify(list));
    setNewCode({ code: '', amount: '', percent: '' });
  };

  if (!authed) {
    return (
      <div className="max-w-sm mx-auto mt-20">
        <h1 className="text-2xl font-light mb-6 text-center">Admin Girişi</h1>
        <form onSubmit={login} className="space-y-4">
          <input type="password" value={pass} onChange={(e) => setPass(e.target.value)} placeholder="Şifre" className="w-full px-4 py-3 bg-white border border-beige rounded-xl" />
          <button className="w-full py-3 bg-dark text-cream rounded-full">Giriş</button>
        </form>
        <p className="text-xs text-center text-neutral-400 mt-4">Demo şifre: hediye2026</p>
      </div>
    );
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-light">Yönetim Paneli</h1>
        <button onClick={() => { sessionStorage.removeItem('hediye-admin'); setAuthed(false); }} className="text-sm text-neutral-500">Çıkış</button>
      </div>

      <div className="flex gap-3 mb-8 text-sm">
        {(['urun', 'siparis', 'kod'] as const).map((t) => (
          <button key={t} onClick={() => setTab(t)} className={`px-5 py-2 rounded-full ${tab === t ? 'bg-dark text-cream' : 'bg-beige/50'}`}>
            {t === 'urun' ? 'Ürünler' : t === 'siparis' ? 'Siparişler' : 'Kampanyalar'}
          </button>
        ))}
      </div>

      {tab === 'urun' && (
        <div className="space-y-8">
          <div className="bg-white/60 rounded-2xl p-6 border border-beige/40 space-y-4">
            <h2 className="font-medium">Yeni Ürün</h2>
            <input placeholder="Ürün adı" value={newProduct.name} onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })} className="w-full px-4 py-3 bg-white border border-beige rounded-xl" />
            <input placeholder="Fiyat" type="number" value={newProduct.price} onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })} className="w-full px-4 py-3 bg-white border border-beige rounded-xl" />
            <input placeholder="Görsel URL" value={newProduct.image} onChange={(e) => setNewProduct({ ...newProduct, image: e.target.value })} className="w-full px-4 py-3 bg-white border border-beige rounded-xl" />
            <textarea placeholder="Açıklama" value={newProduct.description} onChange={(e) => setNewProduct({ ...newProduct, description: e.target.value })} className="w-full px-4 py-3 bg-white border border-beige rounded-xl h-20" />
            <label className="flex items-center gap-2 text-sm">
              <input type="checkbox" checked={newProduct.personalized} onChange={(e) => setNewProduct({ ...newProduct, personalized: e.target.checked })} />
              Kişiye özel
            </label>
            <button onClick={addProduct} className="px-6 py-3 bg-dark text-cream rounded-full text-sm">Ekle</button>
          </div>
          <div className="space-y-3">
            {products.map((p) => (
              <div key={p.id} className="flex justify-between items-center bg-white/40 rounded-xl p-4">
                <div><span className="font-medium">{p.name}</span> <span className="ml-3 text-sm text-neutral-500">{p.price} TL</span></div>
                <button onClick={() => saveProducts(products.filter((x) => x.id !== p.id))} className="text-sm text-red-600">Sil</button>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'siparis' && (
        <div className="space-y-4">
          {orders.length === 0 && <p className="text-neutral-500">Henüz sipariş yok.</p>}
          {orders.map((o) => (
            <div key={o.id} className="bg-white/60 rounded-2xl p-5 border border-beige/40 text-sm">
              <p className="font-medium">{o.name} · {o.phone || o.email}</p>
              <p className="text-neutral-500 mt-1">{o.address}</p>
              <p className="mt-2">{o.items?.length || 0} ürün · {new Date(o.date).toLocaleString('tr-TR')} · {o.paymentMethod || 'Havale'}</p>
            </div>
          ))}
        </div>
      )}

      {tab === 'kod' && (
        <div className="space-y-8">
          <div className="bg-white/60 rounded-2xl p-6 border border-beige/40 space-y-4">
            <h2 className="font-medium">Kampanya Kodu</h2>
            <input placeholder="Kod" value={newCode.code} onChange={(e) => setNewCode({ ...newCode, code: e.target.value })} className="w-full px-4 py-3 bg-white border border-beige rounded-xl" />
            <div className="grid grid-cols-2 gap-4">
              <input placeholder="Sabit TL" type="number" value={newCode.amount} onChange={(e) => setNewCode({ ...newCode, amount: e.target.value })} className="px-4 py-3 bg-white border border-beige rounded-xl" />
              <input placeholder="Yüzde %" type="number" value={newCode.percent} onChange={(e) => setNewCode({ ...newCode, percent: e.target.value })} className="px-4 py-3 bg-white border border-beige rounded-xl" />
            </div>
            <button onClick={addCode} className="px-6 py-3 bg-dark text-cream rounded-full text-sm">Ekle</button>
          </div>
          <div className="space-y-2">
            {codes.map((c, i) => (
              <div key={i} className="flex justify-between bg-white/40 rounded-xl p-3 text-sm">
                <span>{c.code}</span>
                <span>{c.amount ? `${c.amount} TL` : `%${c.percent}`}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
