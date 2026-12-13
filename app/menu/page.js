'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

const menuItems = [
  { id: 1, name: 'Shawarma Poulet', description: 'Poulet grillé, légumes frais, sauce blanche', price: 1500, image: 'https://images.pexels.com/photos/14774690/pexels-photo-14774690.jpeg?auto=compress&cs=tinysrgb&w=600' },
  { id: 2, name: 'Shawarma Viande', description: 'Viande de boeuf épicée, crudités, sauce piquante', price: 1800, image: 'https://images.unsplash.com/photo-1529006557810-274b9b2fc783?w=600' },
  { id: 3, name: 'Shawarma Mixte', description: 'Poulet + viande, double générosité', price: 2200, image: 'https://images.pexels.com/photos/18177324/pexels-photo-18177324.jpeg?auto=compress&cs=tinysrgb&w=600' },
  { id: 4, name: 'Assiette Shawarma + Frites', description: 'Shawarma découpé + frites croustillantes', price: 2500, image: 'https://images.pexels.com/photos/18177325/pexels-photo-18177325.jpeg?auto=compress&cs=tinysrgb&w=600' },
  { id: 5, name: 'Frites Seules', description: 'Portion généreuse de frites maison', price: 800, image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=600' },
  { id: 6, name: 'Boisson', description: 'Coca, Fanta ou eau', price: 500, image: 'https://images.unsplash.com/photo-1629203851122-3726ec25f19c?w=600' },
];

export default function Menu() {
  const [cart, setCart] = useState([]);

  useEffect(() => {
    const saved = localStorage.getItem('cart');
    if (saved) setCart(JSON.parse(saved));
  }, []);

  const addToCart = (item) => {
    const existing = cart.find(i => i.id === item.id);
    let newCart;
    if (existing) {
      newCart = cart.map(i => i.id === item.id ? { ...i, qty: i.qty + 1 } : i);
    } else {
      newCart = [...cart, { ...item, qty: 1 }];
    }
    setCart(newCart);
    localStorage.setItem('cart', JSON.stringify(newCart));
  };

  const total = cart.reduce((sum, i) => sum + i.price * i.qty, 0);

  return (
    <div className="max-w-6xl mx-auto px-6 py-12">
      <h1 className="text-5xl font-serif text-gold text-center mb-4">Notre Menu</h1>
      <p className="text-center text-gray-400 mb-12">Choisissez vos plats préférés</p>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {menuItems.map(item => (
          <div key={item.id} className="bg-black/40 rounded-xl overflow-hidden border border-gold/20 hover:border-gold/50 transition">
            <img src={item.image} alt={item.name} className="w-full h-48 object-cover" />
            <div className="p-5">
              <h3 className="text-xl font-serif text-gold mb-1">{item.name}</h3>
              <p className="text-sm text-gray-400 mb-3">{item.description}</p>
              <div className="flex justify-between items-center">
                <span className="text-lg font-semibold">{item.price.toLocaleString()} FCFA</span>
                <button
                  onClick={() => addToCart(item)}
                  className="bg-gold text-black px-4 py-2 rounded-full text-sm font-medium hover:bg-yellow-500"
                >
                  Ajouter
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {cart.length > 0 && (
        <div className="fixed bottom-6 right-6 bg-gold text-black p-4 rounded-2xl shadow-2xl">
          <p className="font-semibold">{cart.reduce((s, i) => s + i.qty, 0)} article(s) – {total.toLocaleString()} FCFA</p>
          <Link href="/commander" className="block mt-2 text-center underline font-medium">Voir le panier →</Link>
        </div>
      )}
    </div>
  );
}
