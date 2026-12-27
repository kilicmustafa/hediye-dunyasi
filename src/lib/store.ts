export type Product = {
  id: string;
  name: string;
  price: number;
  image: string;
  description: string;
  category: string;
  stock: number;
  personalized?: boolean;
};

export type CartItem = Product & {
  qty: number;
  customName?: string;
  customMessage?: string;
};

export type Order = {
  id: string;
  items: CartItem[];
  total: number;
  customer: { name: string; email: string; phone: string; address: string; note?: string };
  status: 'beklemede' | 'ödendi' | 'hazırlanıyor' | 'kargoda' | 'tamamlandı';
  paymentMethod: 'kart' | 'havale';
  date: string;
};

const defaultProducts: Product[] = [
  {
    id: '1',
    name: 'İsme Özel Seramik Kupa',
    price: 249,
    image: 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=800&q=80',
    description: 'El yapımı seramik kupa üzerine isim veya kısa mesaj. Kaligrafi tarzı baskı.',
    category: 'Kupa',
    stock: 24,
    personalized: true,
  },
  {
    id: '2',
    name: 'Kaligrafi Tablo',
    price: 399,
    image: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?w=800&q=80',
    description: 'Özel kaligrafi çalışması, çerçeveli. Seçtiğiniz metinle hazırlanır.',
    category: 'Tablo',
    stock: 12,
    personalized: true,
  },
  {
    id: '3',
    name: 'Minimal Hediye Kutusu',
    price: 189,
    image: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=800&q=80',
    description: 'Şık ambalajlı küçük hediye seti. Doğum günü ve özel günler için.',
    category: 'Set',
    stock: 30,
  },
];

export function getProducts(): Product[] {
  if (typeof window === 'undefined') return defaultProducts;
  const saved = localStorage.getItem('hediye-products');
  return saved ? JSON.parse(saved) : defaultProducts;
}

export function saveProducts(products: Product[]) {
  localStorage.setItem('hediye-products', JSON.stringify(products));
}
