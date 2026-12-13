# Chawarma Express – Site Professionnel

Site vitrine élégant + système de commande intégré pour le restaurant **Chawarma Express** (Abomey-Calavi, face à l'UAC, Bénin).

Inspiré des grands restaurants béninois comme le Sofitel Cotonou Marina : design raffiné, photos haute qualité, ambiance premium.

## Fonctionnalités

- Accueil et présentation élégante
- Menu interactif avec ajout au panier
- Commande de plats (livraison / à emporter) – pas de réservation de tables
- Gestion des rôles :
  - **Patron** : Dashboard complet (commandes, statuts, stats)
  - **Employés** : Voir les commandes, changer le statut (en préparation → prêt → en livraison → livré)
- Interface responsive et professionnelle

## Compte de démo (localStorage)

| Rôle      | Identifiant | Mot de passe |
|-----------|-------------|--------------|
| Patron    | patron      | patron123    |
| Employé   | employe     | employe123   |

## Technologies

- Next.js 14 (App Router)
- Tailwind CSS
- Client-side pour la démo (prêt pour migration Supabase / Firebase)

## Déploiement en production (gratuit & rapide)

1. Allez sur [vercel.com](https://vercel.com)
2. Connectez votre compte GitHub
3. Importez ce dépôt `chawarma-express`
4. Déployez → site en ligne en moins de 2 minutes

## Développement local

```bash
npm install
npm run dev
```

Ouvrez http://localhost:3000

---

Images issues de Unsplash et Pexels (licence libre). Remplacez-les par vos propres photos pour le restaurant.
