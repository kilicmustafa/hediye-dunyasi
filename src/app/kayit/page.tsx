'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function Kayit() {
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [success, setSuccess] = useState(false);
  const router = useRouter();

  const register = (e: React.FormEvent) => {
    e.preventDefault();
    const users = JSON.parse(localStorage.getItem('hediye-users') || '[]');
    if (users.find((u: any) => u.email === form.email)) {
      alert('Bu e-posta zaten kayıtlı');
      return;
    }
    users.push(form);
    localStorage.setItem('hediye-users', JSON.stringify(users));
    localStorage.setItem('hediye-user', JSON.stringify({ email: form.email, name: form.name }));
    setSuccess(true);
    setTimeout(() => router.push('/hesabim'), 1200);
  };

  return (
    <div className="max-w-md mx-auto">
      <h1 className="text-3xl font-light mb-8 text-center">Kayıt Ol</h1>
      {success ? (
        <div className="text-center py-10">
          <p className="text-lg">Hesabın oluşturuldu 🎉</p>
          <p className="text-sm text-neutral-500 mt-2">Yönlendiriliyorsun...</p>
        </div>
      ) : (
        <form onSubmit={register} className="space-y-5">
          <input required placeholder="Ad Soyad" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full px-4 py-3 bg-white border border-beige rounded-xl" />
          <input required type="email" placeholder="E-posta" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full px-4 py-3 bg-white border border-beige rounded-xl" />
          <input required type="password" placeholder="Şifre" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} className="w-full px-4 py-3 bg-white border border-beige rounded-xl" />
          <button type="submit" className="w-full py-3.5 bg-dark text-cream rounded-full">Kayıt Ol</button>
        </form>
      )}
    </div>
  );
}
