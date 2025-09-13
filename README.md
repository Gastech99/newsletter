# Newsletter

Ce projet est une application Next.js permettant aux utilisateurs de s'abonner à une newsletter DevOps.

## Fonctionnalités

- Formulaire d'abonnement avec contrôle du format email
- Toasts de notification (succès/erreur)
- Intégration Tailwind CSS & DaisyUI pour le design
- Thème "dracula" appliqué

## Installation

1. Clone le repo :
   ```bash
   git clone <url-du-repo>
   ```
2. Installe les dépendances :
   ```bash
   npm install
   ```
3. Lance le serveur de développement :
   ```bash
   npm run dev
   ```

## Structure du projet

```
newsletter/
├── src/
│   └── app/
│       ├── page.tsx
│       ├── layout.tsx
│       └── globals.css
├── tailwind.config.ts
├── postcss.config.mjs
├── package.json
└── README.md
```

## Personnalisation

- Modifie le titre du site dans `src/app/layout.tsx` (export `metadata`)
- Le thème DaisyUI est défini dans `tailwind.config.ts`

## Auteur

- Djimo Gassama
