// Importe le type FC (Functional Component) de React
import { type FC } from 'react'
// Importe les styles CSS spécifiques à App
import './App.css'
// Importe le composant ProteinCalculator depuis le dossier components
import { ProteinCalculator } from './components/ProteinCalculator'

// Composant racine de l'application
// C'est le composant le plus haut niveau (parent) de notre application React
const App: FC = () => {
  // Retourne le JSX (HTML de React)
  return (
    // Fragment React (<>...</>) pour grouper les éléments sans ajouter de div inutile dans le DOM
    <>
      {/* Titre principal de la page affiché tout en haut */}
      <h1>Projet React : Calculateur de Protéines</h1>
      
      {/* Intégration du composant calculateur qui contient toute la logique */}
      {/* C'est ici que notre application "utile" commence */}
      <ProteinCalculator />
    </>
  )
}

// Exporte le composant App pour qu'il puisse être utilisé dans main.tsx
export default App
