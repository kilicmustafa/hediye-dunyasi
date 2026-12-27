import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Hediye Dünyası | Erzincan',
  description: 'Kişiye özel hediyeler, kaligrafi ve sanatsal hediyelikler. Erzincan Merkez.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="tr">
      <body className="min-h-screen bg-cream">
        <header className="border-b border-beige/60 bg-white/70 backdrop-blur-sm sticky top-0 z-50">
          <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
            <a href="/" className="text-xl font-medium tracking-tight">Hediye Dünyası</a>
            <nav className="flex gap-8 text-sm">
              <a href="/urunler" className="hover:text-accent transition">Ürünler</a>
              <a href="/sepet" className="hover:text-accent transition">Sepet</a>
              <a href="/admin" className="text-accent/80 hover:text-accent">Admin</a>
            </nav>
          </div>
        </header>
        <main className="max-w-6xl mx-auto px-6 py-10">{children}</main>
        <footer className="border-t border-beige/60 mt-20 py-10 text-center text-sm text-neutral-500">
          <p>Hediye Dünyası & Kaligrafi Sanat · Erzincan Merkez</p>
          <p className="mt-1">İnönü Mah. Ordu Cad. No: 37/2</p>
        </footer>
      </body>
    </html>
  );
}
