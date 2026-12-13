'use client';

import Link from 'next/link';

export default function Home() {
  return (
    <div>
      {/* Hero */}
      <section className="relative h-[80vh] flex items-center justify-center overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1530469912745-a215c6b256ea?w=1600&h=900&fit=crop"
          alt="Shawarma Express"
          className="absolute inset-0 w-full h-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent" />
        <div className="relative z-10 text-center px-6">
          <h1 className="text-5xl md:text-7xl font-serif font-bold text-gold mb-4">Chawarma Express</h1>
          <p className="text-xl md:text-2xl text-cream mb-8 max-w-2xl mx-auto">
            Le goût authentique du shawarma, servi avec élégance à Abomey-Calavi.
          </p>
          <Link
            href="/menu"
            className="inline-block bg-gold text-black px-8 py-4 rounded-full font-semibold hover:bg-yellow-500 transition text-lg"
          >
            Découvrir le Menu
          </Link>
        </div>
      </section>

      {/* About */}
      <section className="max-w-6xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="text-4xl font-serif text-gold mb-6">Une expérience raffinée</h2>
          <p className="text-lg text-gray-300 leading-relaxed mb-4">
            Situé en face de l'Université d'Abomey-Calavi, Chawarma Express allie la tradition des shawarmas généreux à une présentation soignée, digne des meilleures tables béninoises.
          </p>
          <p className="text-lg text-gray-300 leading-relaxed">
            Viande grillée à la perfection, sauces maison et légumes frais – le tout livré rapidement chez vous.
          </p>
        </div>
        <img
          src="https://images.pexels.com/photos/18177325/pexels-photo-18177325.jpeg?auto=compress&cs=tinysrgb&w=800"
          alt="Platter shawarma"
          className="rounded-lg shadow-2xl"
        />
      </section>

      {/* CTA */}
      <section className="bg-gold/10 py-16 text-center">
        <h2 className="text-3xl font-serif mb-4">Commandez maintenant</h2>
        <p className="mb-6 text-gray-300">Livraison rapide à Abomey-Calavi et environs</p>
        <Link href="/commander" className="bg-gold text-black px-8 py-3 rounded-full font-semibold hover:bg-yellow-500">
          Passer commande
        </Link>
      </section>
    </div>
  );
}
