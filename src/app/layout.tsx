import type { Metadata } from 'next';
import './globals.css';
import Header from '@/components/Header';

export const metadata: Metadata = {
  title: 'Hediye Dünyası | Erzincan',
  description: 'Kişiye özel hediyeler, kaligrafi ve sanatsal hediyelikler. Erzincan Merkez.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr">
      <body className="min-h-screen bg-cream">
        <Header />
        <main className="max-w-6xl mx-auto px-6 py-10">{children}</main>
        <footer className="border-t border-beige/60 mt-20 py-10 text-center text-sm text-neutral-500">
          <p>Hediye Dünyası & Kaligrafi Sanat · Erzincan Merkez</p>
          <p className="mt-1">İnönü Mah. Ordu Cad. No: 37/2</p>
        </footer>
      </body>
    </html>
  );
}
