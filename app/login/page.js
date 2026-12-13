'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function Login() {
  const [id, setId] = useState('');
  const [password, setPassword] = useState('');
  const router = useRouter();

  const handleLogin = (e) => {
    e.preventDefault();
    const users = {
      patron: { password: 'patron123', role: 'patron' },
      employe: { password: 'employe123', role: 'employee' },
    };
    if (users[id] && users[id].password === password) {
      localStorage.setItem('staff', JSON.stringify({ id, role: users[id].role }));
      router.push('/dashboard');
    } else {
      alert('Identifiants incorrects');
    }
  };

  return (
    <div className="min-h-[70vh] flex items-center justify-center px-6">
      <form onSubmit={handleLogin} className="bg-black/50 p-8 rounded-2xl border border-gold/30 w-full max-w-md">
        <h1 className="text-3xl font-serif text-gold text-center mb-6">Espace Staff</h1>
        <input placeholder="Identifiant (patron ou employe)" value={id} onChange={e => setId(e.target.value)} className="w-full p-3 mb-4 bg-black/40 border border-gold/20 rounded" required />
        <input type="password" placeholder="Mot de passe" value={password} onChange={e => setPassword(e.target.value)} className="w-full p-3 mb-6 bg-black/40 border border-gold/20 rounded" required />
        <button type="submit" className="w-full bg-gold text-black py-3 rounded-full font-semibold">Se connecter</button>
        <p className="text-xs text-center text-gray-500 mt-4">Démo : patron/patron123 ou employe/employe123</p>
      </form>
    </div>
  );
}
