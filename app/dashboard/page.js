'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

const statuses = ['en préparation', 'prêt', 'en livraison', 'livré'];

export default function Dashboard() {
  const [orders, setOrders] = useState([]);
  const [staff, setStaff] = useState(null);
  const router = useRouter();

  useEffect(() => {
    const s = localStorage.getItem('staff');
    if (!s) {
      router.push('/login');
      return;
    }
    setStaff(JSON.parse(s));
    const o = JSON.parse(localStorage.getItem('orders') || '[]');
    setOrders(o);
  }, [router]);

  const updateStatus = (id, newStatus) => {
    const updated = orders.map(o => o.id === id ? { ...o, status: newStatus } : o);
    setOrders(updated);
    localStorage.setItem('orders', JSON.stringify(updated));
  };

  const logout = () => {
    localStorage.removeItem('staff');
    router.push('/login');
  };

  if (!staff) return null;

  return (
    <div className="max-w-6xl mx-auto px-6 py-12">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-4xl font-serif text-gold">Dashboard {staff.role === 'patron' ? 'Patron' : 'Employé'}</h1>
          <p className="text-gray-400">Connecté en tant que {staff.id}</p>
        </div>
        <button onClick={logout} className="text-sm border border-gold/40 px-4 py-2 rounded hover:bg-gold/10">Déconnexion</button>
      </div>

      {orders.length === 0 ? (
        <p className="text-center text-gray-400 py-20">Aucune commande pour le moment.</p>
      ) : (
        <div className="space-y-6">
          {orders.map(order => (
            <div key={order.id} className="bg-black/40 border border-gold/20 rounded-xl p-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <p className="font-semibold text-lg">Commande #{order.id}</p>
                  <p className="text-sm text-gray-400">{order.date} – {order.customer.name} ({order.customer.phone})</p>
                  {order.customer.address && <p className="text-sm text-gray-500">Adresse : {order.customer.address}</p>}
                </div>
                <span className="px-3 py-1 bg-gold/20 text-gold rounded-full text-sm">{order.status}</span>
              </div>

              <ul className="text-sm mb-4 space-y-1">
                {order.items.map(item => (
                  <li key={item.id}>{item.qty} × {item.name} – {(item.price * item.qty).toLocaleString()} FCFA</li>
                ))}
              </ul>
              <p className="font-semibold text-gold mb-4">Total : {order.total.toLocaleString()} FCFA</p>

              <div className="flex flex-wrap gap-2">
                {statuses.map(st => (
                  <button
                    key={st}
                    onClick={() => updateStatus(order.id, st)}
                    disabled={order.status === st}
                    className={`px-3 py-1 text-xs rounded-full border ${order.status === st ? 'bg-gold text-black' : 'border-gold/40 hover:bg-gold/10'}`}
                  >
                    {st}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
