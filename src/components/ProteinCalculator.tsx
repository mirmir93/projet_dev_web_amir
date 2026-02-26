// Importe useState pour gérer l'état local du composant (les données qui changent)
import { useState } from 'react';
// Importe les styles CSS spécifiques à ce composant
import './ProteinCalculator.css';

// Définition de la structure d'un objectif (Type TypeScript)
// Cela nous aide à garantir que chaque objectif a toujours ces 4 propriétés
type Objective = {
  id: string;        // Identifiant unique (ex: 'sedentary')
  label: string;     // Nom affiché à l'utilisateur (ex: 'Sédentaire')
  minFactor: number; // Multiplicateur minimum de protéines (g/kg)
  maxFactor: number; // Multiplicateur maximum de protéines (g/kg)
};

// Tableau constant contenant tous les objectifs disponibles
// Ces données sont statiques et ne changent pas pendant l'utilisation de l'application
const OBJECTIVES: Objective[] = [
  { id: 'sedentary', label: 'Sédentaire', minFactor: 0.8, maxFactor: 1.0 },
  { id: 'endurance', label: 'Endurance', minFactor: 1.2, maxFactor: 1.6 },
  { id: 'muscle_maintain', label: 'Conservation de la masse musculaire', minFactor: 1.6, maxFactor: 1.8 },
  { id: 'muscle_gain', label: 'Prise de masse musculaire', minFactor: 1.8, maxFactor: 2.2 },
];

// Composant principal "ProteinCalculator"
// Il contient toute la logique de calcul et l'interface utilisateur
export const ProteinCalculator = () => {
  // --- ETATS DU COMPOSANT (VARIABLES QUI CHANGENT) ---

  // Poids minimum (kg). Initialisé à 60.
  // Peut être un nombre ou une chaîne vide (pour permettre à l'utilisateur d'effacer le champ)
  const [minWeight, setMinWeight] = useState<number | string>(60);
  
  // Poids maximum (kg). Initialisé à 80.
  const [maxWeight, setMaxWeight] = useState<number | string>(80);
  
  // Nombre de lignes à afficher dans le tableau (durée). Initialisé à 7 jours/lignes.
  const [numRows, setNumRows] = useState<number | string>(7);
  
  // Liste des identifiants d'objectifs sélectionnés (ex: ['sedentary', 'muscle_gain'])
  // Initialisé avec 'sedentary' par défaut.
  const [selectedObjectives, setSelectedObjectives] = useState<string[]>(['sedentary']);

  // --- FONCTIONS DE GESTION DES EVENEMENTS (HANDLERS) ---

  // Fonction appelée quand une case à cocher d'objectif est changée
  const handleObjectiveChange = (objectiveId: string) => {
    // Vérifie si l'objectif est déjà dans la liste des sélectionnés
    if (selectedObjectives.includes(objectiveId)) {
      // Si oui, on le retire (filter garde tous ceux qui sont DIFFÉRENTS de l'id cliqué)
      setSelectedObjectives(selectedObjectives.filter(id => id !== objectiveId));
    } else {
      // Si non, on l'ajoute à la liste existante (spread operator ...prev)
      setSelectedObjectives([...selectedObjectives, objectiveId]);
    }
  };

  // --- LOGIQUE DE CALCUL DU TABLEAU ---

  // Fonction pour générer les données du tableau
  // Cette fonction est appelée à chaque rendu pour recalculer les valeurs basées sur les états actuels
  const calculateRows = () => {
    // Convertit les entrées en nombres (ou 0 si vide/invalide) pour les calculs
    // On utilise Number(...) pour s'assurer qu'on travaille avec des chiffres
    const minW = typeof minWeight === 'number' ? minWeight : Number(minWeight) || 0;
    const maxW = typeof maxWeight === 'number' ? maxWeight : Number(maxWeight) || 0;
    const rowsCount = typeof numRows === 'number' ? numRows : Number(numRows) || 0;

    // Si on n'a pas de lignes à dessiner, on retourne un tableau vide
    if (rowsCount <= 0) return [];

    // Crée un tableau vide qui va contenir nos résultats
    const rows = [];
    
    // Calcule le pas (l'augmentation de poids par ligne)
    // Différence entre Max et Min divisée par (Nombre de lignes - 1)
    // Si une seule ligne, le pas est 0
    const step = rowsCount > 1 ? (maxW - minW) / (rowsCount - 1) : 0;

    // BOUCLE FOR : Génère chaque ligne du tableau
    for (let i = 0; i < rowsCount; i++) {
      // Calcule le poids pour cette ligne spécifique
      // Poids de base + (numéro de ligne * augmentation par ligne)
      const currentWeight = minW + (step * i);
      
      // Crée un objet pour cette ligne avec le poids calculé (arrondi à 1 décimale)
      // 'toFixed(1)' retourne une string, donc on garde 'weight' comme string pour l'affichage
      const rowData: any = { 
        weight: currentWeight.toFixed(1) 
      };

      // Pour chaque objectif SÉLECTIONNÉ, on calcule la fourchette de protéines
      selectedObjectives.forEach(objId => {
        // Trouve les détails de l'objectif complet grâce à son ID
        const objective = OBJECTIVES.find(o => o.id === objId);
        
        // Si on a trouvé l'objectif (sécurité), on fait le calcul
        if (objective) {
          // Protéines Min = Poids actuel * Facteur Min de l'objectif
          const minProtein = (currentWeight * objective.minFactor).toFixed(1);
          // Protéines Max = Poids actuel * Facteur Max de l'objectif
          const maxProtein = (currentWeight * objective.maxFactor).toFixed(1);
          
          // Stocke le résultat formaté "Min - Max g" dans l'objet de la ligne
          // La clé est l'ID de l'objectif (ex: rowData['sedentary'] = "48.0 - 60.0 g")
          rowData[objId] = `${minProtein} - ${maxProtein} g`;
        }
      });

      // Ajoute la ligne complète au tableau de résultats
      rows.push(rowData);
    }
    
    // Retourne toutes les données prêtes à être affichées
    return rows;
  };

  // Exécute le calcul pour obtenir les données actuelles
  const tableData = calculateRows();

  // --- RENDU (INTERFACE UTILISATEUR) ---
  return (
    // Conteneur principal avec la classe CSS 'protein-calculator'
    <div className="protein-calculator">
      
      {/* Titre de la section */}
      <h2>Calculateur de besoins en protéines</h2>
      
      {/* Zone des contrôles (Inputs et Checkboxes) */}
      <div className="controls">
        
        {/* Groupe 1 : Saisie des poids et durée */}
        <div className="input-group">
          <h3>Paramètres</h3>
          
          {/* Champ Poids Minimum */}
          <label>
            Poids min (kg):
            <input 
              type="number" 
              value={minWeight} 
              // Met à jour l'état quand l'utilisateur tape (convertit en nombre si possible)
              onChange={(e) => setMinWeight(e.target.value === '' ? '' : Number(e.target.value))}
            />
          </label>
          
          {/* Champ Poids Maximum */}
          <label>
            Poids max (kg):
            <input 
              type="number" 
              value={maxWeight} 
              onChange={(e) => setMaxWeight(e.target.value === '' ? '' : Number(e.target.value))}
            />
          </label>
          
          {/* Champ Nombre de lignes (Durée) */}
          <label>
             Nombre de lignes:
            <input 
              type="number" 
              value={numRows} 
              onChange={(e) => setNumRows(e.target.value === '' ? '' : Number(e.target.value))}
            />
          </label>
        </div>

        {/* Groupe 2 : Sélection des objectifs */}
        <div className="objectives-group">
          <h3>Objectifs</h3>
          <div className="checkboxes">
            {/* Boucle sur TOUS les objectifs définis dans la constante pour afficher les cases */}
            {OBJECTIVES.map(obj => (
              <label key={obj.id} className="checkbox-label">
                <input 
                  type="checkbox" 
                  // La case est cochée si l'ID est dans la liste des sélectionnés
                  checked={selectedObjectives.includes(obj.id)} 
                  // Appelle la fonction de gestion quand on clique
                  onChange={() => handleObjectiveChange(obj.id)}
                />
                {/* Affiche le nom de l'objectif */}
                {obj.label}
              </label>
            ))}
          </div>
        </div>
      </div>

      {/* Zone du Tableau de Résultats */}
      <div className="table-container">
        {/* Vérifie si on a des objectifs sélectionnés avant d'afficher le tableau */}
        {selectedObjectives.length > 0 ? (
          <table>
            <thead>
              <tr>
                {/* Première colonne fixe : Poids (kg) */}
                <th>Poids (kg)</th>
                
                {/* Colonnes dynamiques : Une pour chaque objectif sélectionné */}
                {OBJECTIVES
                  // On ne garde que ceux qui sont cochés
                  .filter(obj => selectedObjectives.includes(obj.id))
                  // Pour chaque objectif coché, on crée une colonne d'en-tête <th>
                  .map(obj => (
                    <th key={obj.id}>{obj.label}</th>
                  ))
                }
              </tr>
            </thead>
            <tbody>
              {/* Génère les lignes du corps du tableau (tbody) */}
              {tableData.map((row, index) => (
                // Utilise l'index comme clé (unique pour chaque ligne générée)
                <tr key={index}>
                  {/* Cellule de poids (toujours la première) */}
                  <td>{row.weight}</td>
                  
                  {/* Cellules de résultats pour chaque objectif sélectionné */}
                  {OBJECTIVES
                    .filter(obj => selectedObjectives.includes(obj.id))
                    .map(obj => (
                      // Affiche la valeur calculée (ex: "48 - 60 g") pour cet objectif
                      <td key={obj.id}>{row[obj.id]}</td>
                    ))
                  }
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          // Message affiché si aucun objectif n'est sélectionné
          <p style={{ textAlign: 'center', color: '#666' }}>
            Veuillez sélectionner au moins un objectif pour voir les résultats.
          </p>
        )}
      </div>
    </div>
  );
};
