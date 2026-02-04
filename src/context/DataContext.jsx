import { createContext, useEffect, useState } from "react";

export const DataContext = createContext();

export const DataProvider = ({ children }) => {
  const [objectifs, setObjectifs] = useState(() => {
    const saved = localStorage.getItem("zoom_objectifs");
    return saved ? JSON.parse(saved) : [];
    /* Vérifie si des objectifs sont déjà sauvegardés (dans la base de données locale ) */
  });

  const [settings, setSettings] = useState(() => {
    const saved = localStorage.getItem("zoom_settings");
    return saved ? JSON.parse(saved) : {
      userName: "Utilisateur",                          // Nom par défaut
      startDate: new Date().toISOString().split('T')[0] // Date du jour au format YYYY-MM-DD
    };
    /* Vérifie si des paramètres => (settings) sont déjà sauvegardés (dans la base de données locale ) */
  });

// Sauvegarde des objectifs dans le localStorage ON JSON (JSON.stringify) à chaque modification
  useEffect(() => {
    localStorage.setItem("zoom_objectifs", JSON.stringify(objectifs));
  }, [objectifs]);

// Sauvegarde des paramètres dans le localStorage ON JSON (JSON.stringify) à chaque modification
  useEffect(() => {
    localStorage.setItem("zoom_settings", JSON.stringify(settings));
  }, [settings]);

  const addObjectif = (title) => {
    if (!title.trim()) return;

    const newObjectif = {
      id: Date.now(),
      title: title.trim(),
      status: "pending",
      priority: "standard",
      createdAt: new Date().toISOString().split('T')[0],
      completedAt: null
    };

    // crée un nouveau tableau avec l'ancien + le nouveau objectif 
    setObjectifs([...objectifs, newObjectif]);
  };

  // Met à jour le statut et la priorité d'un objectif
  const moveObjectif = (id, status, priority) => {
    setObjectifs(objectifs.map(obj => {
      if (obj.id === id) {
        return {
          ...obj,
          status,
          priority,
          completedAt: status === "completed" ? new Date().toISOString().split('T')[0] : null // Met à jour la date de complétion si l'objectif est complété
        };
      }
      return obj;
    }));
  };
 
  // Met à jour le titre d'un objectif
  const updateObjectif = (id, title) => {
    setObjectifs(objectifs.map(obj => {
      if (obj.id === id) {
        return { ...obj, title: title.trim() };
      }
      return obj;
    }));
  };

  // Supprime(filter) un objectif par son ID 
  const deleteObjectif = (id) => {
    setObjectifs(objectifs.filter(obj => obj.id !== id));
  };

  const contextValue = {
    objectifs,
    settings,
    setSettings,
    addObjectif,
    moveObjectif,
    updateObjectif,
    deleteObjectif
  };

  return (
    <DataContext.Provider value={contextValue}>
      {children}
    </DataContext.Provider>
  );
};