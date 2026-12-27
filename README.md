# Hediye Dünyası

Modern, minimal online hediye mağazası.

## Özellikler
- Ürün listeleme ve detay
- Kişiye özel sipariş alanları (isim / mesaj)
- Sepet + kampanya kodu
- IBAN ile ödeme bilgisi
- Admin paneli (ürün ekle/sil, siparişleri gör, kampanya kodu tanımla)

## Çalıştırma
```bash
npm install
npm run dev
```

## Notlar
- Şu an veriler tarayıcı localStorage’da tutuluyor (demo).
- Gerçek üretim için Supabase / Vercel Postgres + dosya yükleme (Vercel Blob) eklenecek.
- Dil şu an Türkçe, i18n’e hazır yapıda.
