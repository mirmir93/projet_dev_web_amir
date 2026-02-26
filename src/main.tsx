// Importe le composant StrictMode de React pour détecter les problèmes potentiels
import { StrictMode } from 'react'
// Importe createRoot pour créer la racine de l'application React
import { createRoot } from 'react-dom/client'
// Importe les styles globaux de l'application (supposés être dans index.css)
import './index.css'
// Importe le composant principal App
import App from './App.tsx'

// Point d'entrée de l'application React
// On cherche l'élément HTML avec l'id 'root' et on y "injecte" notre application
// Le point d'exclamation (!) indique à TypeScript que 'root' existe forcément
createRoot(document.getElementById('root')!).render(
  // Enveloppe l'application dans StrictMode pour activer des vérifications supplémentaires en développement
  <StrictMode>
    {/* Affiche le composant principal App qui contient tout le reste */}
    <App />
  </StrictMode>,
)
