import React from 'react';

const featureIcons = [
  {
    title: 'Calore istantaneo',
    description: 'Tre livelli di riscaldamento integrati con batteria USB inclusa.',
    emoji: '🔥',
  },
  {
    title: 'Ultra morbido',
    description: 'Felpa in pile ipoallergenico, piacevole sulla pelle.',
    emoji: '🧸',
  },
  {
    title: 'Resistente a pioggia e vento',
    description: 'Trattamento idrorepellente con cappuccio regolabile.',
    emoji: '🌧️',
  },
];

const benefits = [
  'Mantieni il corpo alla temperatura ideale fino a 8 ore consecutive.',
  'Batteria USB inclusa, si ricarica come lo smartphone e pesa pochissimo.',
  'Interno in pile traspirante, esterno soft-shell impermeabile.',
  'Lavabile in lavatrice: basta staccare il powerbank e sei pronto.',
  'Taglio unisex con zip magnetica: si indossa al volo anche con i guanti.',
];

const reviews = [
  {
    name: 'Giulia, Milano',
    text: 'Lo uso per andare al lavoro in bici: finalmente arrivo senza tremare. Il calore è uniforme e veloce.',
    rating: 5,
  },
  {
    name: 'Luca, Torino',
    text: 'Week-end in montagna a -3°C, non ho mai avuto freddo. La batteria dura davvero tanto.',
    rating: 5,
  },
  {
    name: 'Sara, Bologna',
    text: 'Morbido, caldo e bello da vedere. Ho preso una taglia in più per indossarlo sopra i maglioni.',
    rating: 4,
  },
];

const faqs = [
  {
    q: 'Quanto dura la batteria?',
    a: 'Fino a 8 ore con intensità media. Il powerbank incluso si ricarica in 90 minuti con USB-C.',
  },
  {
    q: 'Posso lavarlo?',
    a: 'Sì. Scollega il powerbank, chiudi la zip e lavalo a 30° in lavatrice oppure a mano.',
  },
  {
    q: 'Che taglia scelgo?',
    a: 'Vestibilità regolare unisex. Se sei indeciso tra due taglie, scegli quella più ampia per maggior comfort.',
  },
  {
    q: 'È sicuro?',
    a: 'I circuiti di riscaldamento sono isolati e certificati CE. Il sistema si spegne automaticamente dopo 8 ore.',
  },
];

const sizes = ['S', 'M', 'L', 'XL', 'XXL'];
const colors = [
  { name: 'Nero grafite', value: '#0f172a' },
  { name: 'Grigio ghiaccio', value: '#e2e8f0' },
  { name: 'Blu notte', value: '#0f172a' },
];

const starRow = (count: number) => '★★★★★☆☆☆☆☆'.slice(0, count).padEnd(5, '☆');

const App: React.FC = () => {
  const [selectedSize, setSelectedSize] = React.useState('L');
  const [selectedColor, setSelectedColor] = React.useState(colors[0].name);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 pb-28">
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-2xl bg-gradient-to-br from-amber-400 to-rose-500 flex items-center justify-center text-white font-bold text-lg shadow">H</div>
            <div>
              <p className="text-xs text-slate-500">Heated Hoodie • Edizione 2025</p>
              <h1 className="text-lg font-semibold">Caldo immediato, zero ingombri</h1>
            </div>
          </div>
          <span className="text-xs font-semibold px-2 py-1 bg-emerald-50 text-emerald-700 rounded-full border border-emerald-100">-42%</span>
        </div>
      </header>

      <main className="max-w-xl mx-auto px-4 space-y-8">
        <section className="mt-4 bg-white rounded-3xl overflow-hidden shadow-sm">
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1487222477894-8943e31ef7b2?auto=format&fit=crop&w=1200&q=80"
              alt="Hoodie termico riscaldato"
              className="w-full h-80 object-cover"
            />
            <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between bg-black/70 text-white px-4 py-3 rounded-2xl backdrop-blur">
              <div>
                <p className="text-xs uppercase tracking-wide text-amber-200">Pronto alla neve</p>
                <p className="text-base font-semibold">Impermeabile, antivento, batteria inclusa</p>
              </div>
              <span className="text-sm font-semibold bg-white/20 rounded-full px-3 py-1">8h</span>
            </div>
          </div>
          <div className="p-4 space-y-3">
            <div className="flex items-center gap-3">
              <div className="flex items-center text-amber-500 text-lg">★★★★★</div>
              <p className="text-sm text-slate-600">4.9/5 basato su 1.420 recensioni verificate</p>
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-2xl font-bold text-slate-900">€79,90 <span className="text-base text-slate-500 line-through ml-2">€139,00</span></p>
                <p className="text-sm text-emerald-600 font-semibold">Spedizione espressa gratuita 24/48h</p>
              </div>
              <div className="text-right">
                <p className="text-xs text-slate-500">Offerta scade tra</p>
                <p className="text-lg font-semibold">03:42:18</p>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-white rounded-3xl shadow-sm p-4 space-y-4">
          <div>
            <h2 className="text-lg font-semibold">Scegli taglia e colore</h2>
            <p className="text-sm text-slate-500">Vestibilità unisex, morbida ma aderente dove serve.</p>
          </div>

          <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
            {sizes.map((size) => (
              <button
                key={size}
                onClick={() => setSelectedSize(size)}
                className={`px-4 py-2 rounded-2xl text-sm font-semibold border transition ${
                  selectedSize === size
                    ? 'bg-slate-900 text-white border-slate-900 shadow'
                    : 'bg-slate-100 text-slate-700 border-slate-200'
                }`}
              >
                {size}
              </button>
            ))}
          </div>

          <div className="flex gap-3 overflow-x-auto no-scrollbar pb-1">
            {colors.map((color) => (
              <button
                key={color.name}
                onClick={() => setSelectedColor(color.name)}
                className={`flex items-center gap-3 px-4 py-3 rounded-2xl border text-sm font-semibold transition w-56 ${
                  selectedColor === color.name ? 'border-slate-900 bg-slate-900 text-white shadow-sm' : 'border-slate-200 bg-slate-50'
                }`}
              >
                <span className="w-9 h-9 rounded-xl border shadow-inner" style={{ backgroundColor: color.value }} />
                <div className="text-left">
                  <p>{color.name}</p>
                  <p className="text-xs text-slate-500">Disponibile subito</p>
                </div>
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3 p-3 bg-emerald-50 border border-emerald-100 rounded-2xl">
            <span className="text-xl">⚡</span>
            <div>
              <p className="text-sm font-semibold">Ricevi anche il powerbank slim da 10.000 mAh</p>
              <p className="text-xs text-emerald-700">Incluso nel prezzo, con cavo USB-C.</p>
            </div>
          </div>
        </section>

        <section className="bg-white rounded-3xl shadow-sm p-4 space-y-4">
          <div className="flex items-start gap-3">
            <span className="text-2xl">❄️</span>
            <div>
              <h2 className="text-lg font-semibold">Perché è diverso da ogni altra felpa</h2>
              <p className="text-sm text-slate-600">Ogni dettaglio è pensato per affrontare vento, pioggia e sbalzi di temperatura senza rinunciare allo stile.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {featureIcons.map((feature) => (
              <div key={feature.title} className="p-3 rounded-2xl bg-slate-50 border border-slate-100 flex gap-3 items-start">
                <span className="text-xl">{feature.emoji}</span>
                <div>
                  <p className="font-semibold text-sm">{feature.title}</p>
                  <p className="text-xs text-slate-600 leading-relaxed">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="space-y-3 bg-gradient-to-r from-slate-900 to-slate-800 text-white p-4 rounded-3xl shadow-inner">
            <p className="text-xs uppercase tracking-wide text-amber-300">Tecnologia Climawarm™</p>
            <p className="text-sm leading-relaxed">
              Pannelli in fibra di carbonio su petto, schiena e tasca frontale diffondono il calore in modo uniforme. Il controllo a
              tre livelli mantiene la temperatura costante senza surriscaldare.
            </p>
            <div className="flex items-center gap-3 text-xs text-slate-200">
              <span className="px-3 py-1 rounded-full bg-white/10 border border-white/20">Livello 1 • 36°C</span>
              <span className="px-3 py-1 rounded-full bg-white/10 border border-white/20">Livello 2 • 42°C</span>
              <span className="px-3 py-1 rounded-full bg-white/10 border border-white/20">Livello 3 • 48°C</span>
            </div>
          </div>
        </section>

        <section className="bg-white rounded-3xl shadow-sm p-4 space-y-3">
          <div className="flex items-start gap-3">
            <span className="text-2xl">✅</span>
            <div>
              <h2 className="text-lg font-semibold">Cosa ami dopo una settimana di uso</h2>
              <p className="text-sm text-slate-600">Feedback reali della community che lo indossa ogni giorno.</p>
            </div>
          </div>
          <ul className="space-y-2 text-sm text-slate-700">
            {benefits.map((benefit) => (
              <li key={benefit} className="flex gap-2">
                <span className="text-emerald-500 mt-0.5">●</span>
                <span>{benefit}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="bg-white rounded-3xl shadow-sm p-4 space-y-4">
          <div className="flex items-start gap-3">
            <span className="text-2xl">⭐</span>
            <div>
              <h2 className="text-lg font-semibold">Recensioni verificate</h2>
              <p className="text-sm text-slate-600">Clienti soddisfatti che hanno già detto addio al freddo.</p>
            </div>
          </div>
          <div className="grid grid-cols-1 gap-3">
            {reviews.map((review) => (
              <div key={review.name} className="p-3 rounded-2xl bg-slate-50 border border-slate-100">
                <div className="flex items-center justify-between text-sm">
                  <p className="font-semibold">{review.name}</p>
                  <span className="text-amber-500 font-semibold">{starRow(review.rating)}</span>
                </div>
                <p className="text-sm text-slate-700 mt-2 leading-relaxed">“{review.text}”</p>
              </div>
            ))}
          </div>
          <div className="flex items-center gap-3 text-sm text-slate-600">
            <span className="px-3 py-1 bg-slate-100 rounded-full border border-slate-200">Resi gratuiti 30 giorni</span>
            <span className="px-3 py-1 bg-slate-100 rounded-full border border-slate-200">Garanzia 2 anni</span>
          </div>
        </section>

        <section className="bg-white rounded-3xl shadow-sm p-4 space-y-3">
          <div className="flex items-start gap-3">
            <span className="text-2xl">📦</span>
            <div>
              <h2 className="text-lg font-semibold">Spedizione & resi</h2>
              <p className="text-sm text-slate-600">Pensato per l'acquisto da mobile: chiaro, rapido, senza sorprese.</p>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-slate-700">
            <div className="p-3 rounded-2xl bg-slate-50 border border-slate-100">
              <p className="font-semibold">Spedizione Express</p>
              <p className="text-slate-600 mt-1">Gratuita in 24/48h con tracking. Arriva già in confezione regalo.</p>
            </div>
            <div className="p-3 rounded-2xl bg-slate-50 border border-slate-100">
              <p className="font-semibold">Cambio taglia facile</p>
              <p className="text-slate-600 mt-1">Ritiro a domicilio gratuito entro 30 giorni, rimborso immediato.</p>
            </div>
          </div>
        </section>

        <section className="bg-white rounded-3xl shadow-sm p-4 space-y-3">
          <div className="flex items-start gap-3">
            <span className="text-2xl">❓</span>
            <div>
              <h2 className="text-lg font-semibold">Domande frequenti</h2>
              <p className="text-sm text-slate-600">Risposte rapide prima di aggiungerlo al carrello.</p>
            </div>
          </div>
          <div className="space-y-3">
            {faqs.map((item) => (
              <details key={item.q} className="p-3 rounded-2xl border border-slate-200 bg-slate-50">
                <summary className="font-semibold text-sm cursor-pointer">{item.q}</summary>
                <p className="text-sm text-slate-700 mt-2 leading-relaxed">{item.a}</p>
              </details>
            ))}
          </div>
        </section>
      </main>

      <footer className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 shadow-2xl">
        <div className="max-w-xl mx-auto px-4 py-3 flex items-center justify-between gap-3">
          <div>
            <p className="text-xs text-slate-500">{selectedColor} · Taglia {selectedSize}</p>
            <p className="text-lg font-bold">€79,90</p>
            <p className="text-[11px] text-emerald-600 font-semibold">Spedizione gratis oggi</p>
          </div>
          <button className="flex-1 bg-gradient-to-r from-amber-400 via-rose-500 to-amber-500 text-white font-semibold py-3 rounded-2xl shadow-lg active:scale-95 transition-transform">
            Aggiungi al carrello
          </button>
        </div>
      </footer>
    </div>
  );
};

export default App;
