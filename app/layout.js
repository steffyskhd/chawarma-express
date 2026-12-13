import './globals.css';
import Link from 'next/link';

export const metadata = {
  title: 'Chawarma Express | Abomey-Calavi',
  description: 'Le meilleur shawarma d\'Abomey-Calavi. Commandez en ligne, livraison rapide.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body className="bg-charcoal text-cream min-h-screen">
        <header className="border-b border-gold/30 bg-black/50 backdrop-blur sticky top-0 z-50">
          <nav className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
            <Link href="/" className="text-2xl font-serif font-bold text-gold">Chawarma Express</Link>
            <div className="flex gap-6 text-sm">
              <Link href="/" className="hover:text-gold transition">Accueil</Link>
              <Link href="/menu" className="hover:text-gold transition">Menu</Link>
              <Link href="/commander" className="hover:text-gold transition">Commander</Link>
              <Link href="/login" className="hover:text-gold transition">Staff</Link>
            </div>
          </nav>
        </header>
        <main>{children}</main>
        <footer className="border-t border-gold/20 mt-20 py-8 text-center text-sm text-gray-400">
          © {new Date().getFullYear()} Chawarma Express – En face de l'UAC, Tokpa-Zoungo, Abomey-Calavi
        </footer>
      </body>
    </html>
  );
}
