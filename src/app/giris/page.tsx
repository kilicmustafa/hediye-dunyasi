'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function Giris() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const router = useRouter();

  const login = (e: React.FormEvent) => {
    e.preventDefault();
    const users = JSON.parse(localStorage.getItem('hediye-users') || '[]');
    const user = users.find((u: any) => u.email === email && u.password === password);
    if (user) {
      localStorage.setItem('hediye-user', JSON.stringify({ email: user.email, name: user.name }));
      router.push('/hesabim');
    } else {
      setError('E-posta veya şifre hatalı');
    }
  };

  return (
    <div className="max-w-md mx-auto">
      <h1 className="text-3xl font-light mb-8 text-center">Giriş Yap</h1>
      <form onSubmit={login} className="space-y-5">
        <input required type="email" placeholder="E-posta" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full px-4 py-3 bg-white border border-beige rounded-xl" />
        <input required type="password" placeholder="Şifre" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full px-4 py-3 bg-white border border-beige rounded-xl" />
        {error && <p className="text-sm text-red-600">{error}</p>}
        <button type="submit" className="w-full py-3.5 bg-dark text-cream rounded-full">Giriş Yap</button>
      </form>
      <p className="text-center text-sm mt-6 text-neutral-500">
        Hesabın yok mu? <a href="/kayit" className="text-accent">Kayıt ol</a>
      </p>
    </div>
  );
}
