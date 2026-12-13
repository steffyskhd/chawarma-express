'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function Commander() {
  const [cart, setCart] = useState([]);
  const [form, setForm] = useState({ name: '', phone: '', address: '', note: '' });
  const router = useRouter();

  useEffect(() => {
    const saved = localStorage.getItem('cart');
    if (saved) setCart(JSON.parse(saved));
  }, []);

  const total = cart.reduce((sum, i) => sum + i.price * i.qty, 0);

  const updateQty = (id, delta) => {
    const newCart = cart.map(i => i.id === id ? { ...i, qty: Math.max(1, i.qty + delta) } : i);
    setCart(newCart);
    localStorage.setItem('cart', JSON.stringify(newCart));
  };

  const remove = (id) => {
    const newCart = cart.filter(i => i.id !== id);
    setCart(newCart);
    localStorage.setItem('cart', JSON.stringify(newCart));
  };

  const submitOrder = (e) => {
    e.preventDefault();
    if (!cart.length || !form.name || !form.phone) return alert('Remplissez nom et téléphone');

    const orders = JSON.parse(localStorage.getItem('orders') || '[]');
    const newOrder = {
      id: Date.now(),
      items: cart,
      total,
      customer: form,
      status: 'en préparation',
      date: new Date().toLocaleString('fr-FR'),
    };
    orders.unshift(newOrder);
    localStorage.setItem('orders', JSON.stringify(orders));
    localStorage.removeItem('cart');
    alert('Commande passée avec succès ! Le restaurant la traitera rapidement.');
    router.push('/');
  };

  if (!cart.length) {
    return (
      <div className="max-w-2xl mx-auto px-6 py-20 text-center">
        <h1 className="text-4xl font-serif text-gold mb-4">Votre panier est vide</h1>
        <a href="/menu" className="text-gold underline">Retour au menu</a>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <h1 className="text-4xl font-serif text-gold mb-8">Finaliser la commande</h1>

      <div className="grid md:grid-cols-2 gap-10">
        <div>
          <h2 className="text-2xl font-serif mb-4">Votre panier</h2>
          {cart.map(item => (
            <div key={item.id} className="flex justify-between items-center py-3 border-b border-gold/20">
              <div>
                <p className="font-medium">{item.name}</p>
                <p className="text-sm text-gray-400">{item.price.toLocaleString()} FCFA</p>
              </div>
              <div className="flex items-center gap-3">
                <button onClick={() => updateQty(item.id, -1)} className="w-7 h-7 bg-gold/20 rounded">-</button>
                <span>{item.qty}</span>
                <button onClick={() => updateQty(item.id, 1)} className="w-7 h-7 bg-gold/20 rounded">+</button>
                <button onClick={() => remove(item.id)} className="text-red-400 text-sm ml-2">×</button>
              </div>
            </div>
          ))}
          <p className="text-xl font-semibold mt-6 text-gold">Total : {total.toLocaleString()} FCFA</p>
        </div>

        <form onSubmit={submitOrder} className="space-y-4">
          <h2 className="text-2xl font-serif mb-2">Informations de livraison</h2>
          <input required placeholder="Votre nom" value={form.name} onChange={e => setForm({...form, name: e.target.value})} className="w-full p-3 bg-black/40 border border-gold/30 rounded" />
          <input required placeholder="Téléphone" value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} className="w-full p-3 bg-black/40 border border-gold/30 rounded" />
          <textarea placeholder="Adresse de livraison" value={form.address} onChange={e => setForm({...form, address: e.target.value})} className="w-full p-3 bg-black/40 border border-gold/30 rounded h-24" />
          <textarea placeholder="Note (ex: sans oignons)" value={form.note} onChange={e => setForm({...form, note: e.target.value})} className="w-full p-3 bg-black/40 border border-gold/30 rounded h-20" />
          <button type="submit" className="w-full bg-gold text-black py-4 rounded-full font-semibold text-lg hover:bg-yellow-500">
            Confirmer la commande
          </button>
        </form>
      </div>
    </div>
  );
}
