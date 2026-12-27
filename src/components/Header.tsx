'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

export default function Header() {
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const u = localStorage.getItem('hediye-user');
    if (u) setUser(JSON.parse(u));
  }, []);

  const logout = () => {
    localStorage.removeItem('hediye-user');
    setUser(null);
    window.location.href = '/';
  };

  return (
    <header className="border-b border-beige/60 bg-white/70 backdrop-blur-sm sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link href="/" className="text-xl font-medium tracking-tight">Hediye Dünyası</Link>
        <nav className="flex items-center gap-6 text-sm">
          <Link href="/urunler" className="hover:text-accent transition">Ürünler</Link>
          <Link href="/sepet" className="hover:text-accent transition">Sepet</Link>
          {user ? (
            <>
              <Link href="/hesabim" className="hover:text-accent">Hesabım</Link>
              <button onClick={logout} className="text-neutral-500 hover:text-dark">Çıkış</button>
            </>
          ) : (
            <Link href="/giris" className="hover:text-accent">Giriş</Link>
          )}
          <Link href="/admin" className="text-xs text-neutral-400 hover:text-accent">Admin</Link>
        </nav>
      </div>
    </header>
  );
}
