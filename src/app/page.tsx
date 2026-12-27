export default function Home() {
  return (
    <div className="space-y-20">
      <section className="text-center pt-12 pb-8">
        <p className="text-sm tracking-widest text-accent uppercase mb-4">Erzincan · Kişiye Özel</p>
        <h1 className="text-5xl md:text-6xl font-light tracking-tight leading-tight">
          Sade, anlamlı<br />hediyeler.
        </h1>
        <p className="mt-6 text-lg text-neutral-600 max-w-xl mx-auto">
          Kaligrafi, seramik kupa ve el yapımı özel tasarımlar. İsme özel siparişler için hemen keşfet.
        </p>
        <a
          href="/urunler"
          className="inline-block mt-10 px-8 py-3 bg-dark text-cream rounded-full text-sm hover:bg-neutral-800 transition"
        >
          Ürünleri Gör
        </a>
      </section>

      <section className="grid md:grid-cols-3 gap-6">
        {[
          { title: 'Kaligrafi', desc: 'El yazısı ile kişiselleştirilmiş notlar ve tablolar.' },
          { title: 'Seramik Kupa', desc: 'İsme özel baskılı veya el boyama kupalar.' },
          { title: 'Özel Gün', desc: 'Doğum günü, söz, nişan ve kurumsal hediyeler.' },
        ].map((item) => (
          <div key={item.title} className="bg-white/60 rounded-2xl p-8 border border-beige/40">
            <h3 className="text-lg font-medium mb-2">{item.title}</h3>
            <p className="text-neutral-600 text-sm leading-relaxed">{item.desc}</p>
          </div>
        ))}
      </section>
    </div>
  );
}
