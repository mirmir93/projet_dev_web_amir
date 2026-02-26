# Calculateur de Protéines (Projet React)

## Description du Projet
Ce projet est une application web interactive construite avec **React** et **TypeScript**. 
Elle permet aux utilisateurs de calculer leurs besoins quotidiens en protéines en fonction de :
- Leur poids (fourchette min/max).
- Leurs objectifs (sédentaire, endurance, prise de masse, etc.).
- Une durée simulée (tableau de suivi).

Le but pédagogique est de manipuler l'état React (`useState`), les événements formulaires (`onChange`), et le rendu dynamique de listes (`map`).

## Fonctionnalités
- **Saisie de poids** : L'utilisateur définit une fourchette de poids (Min et Max).
- **Sélection d'objectifs** : Choix multiple parmi plusieurs profils (Sédentaire, Endurance, Prise de masse...).
- **Tableau dynamique** : Génération automatique d'un tableau montrant les besoins en protéines par jour.
- **Support multilingue (Code)** : Le code source est entièrement commenté en français pour faciliter la compréhension.

## Structure du Projet
Le projet est organisé de manière modulaire :
SS
amir_mini_projet/
├── src/
│   ├── components/
│   │   ├── ProteinCalculator.tsx  # Logique principale et affichage
│   │   └── ProteinCalculator.css  # Styles du calculateur
│   ├── App.tsx                    # Composant racine
│   └── main.tsx                   # Point d'entrée de l'application
├── index.html                     # Fichier HTML principal
└── package.json                   # Dépendances (React, TypeScript)

## Installation et Lancement

1. **Installation des dépendances** :
   Ouvrez un terminal dans le dossier du projet et lancez :
   bash
   npm install

2. **Lancement du serveur de développement** :
   bash
   npm run dev
   
   L'application sera accessible (généralement sur `http://localhost:5173` ou `5174`).

## Technologies Utilisées
- **React** (Framework UI)
- **TypeScript** (Typage statique pour plus de sécurité)
- **CSS** (Styles personnalisés)
