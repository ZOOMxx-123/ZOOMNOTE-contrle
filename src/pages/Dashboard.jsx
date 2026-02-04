import { useContext } from "react";
import { DataContext } from "../context/DataContext";
 
export default function Dashboard() {
  const { objectifs, settings } = useContext(DataContext);
 
  // Calcul des statistiques
  const total = objectifs.length;
  // Nombre 
  const done = objectifs.filter(o => o.status === "completed").length;
  const urgent = objectifs.filter(o => o.priority === "urgent" && o.status !== "completed").length;
  const standard = objectifs.filter(o => o.priority === "standard" && o.status !== "completed").length;


  // calculer le pourcentage
  const calculatePercentage = (value) => {
    return total === 0 ? 0 : Math.round((value / total) * 100);
  };


 // Affichage d'un message si aucun objectif n'est présent (^Aucune donnée^)
  if (total === 0) {
    return (
      <div className="fade-in">
        <div className="dashboard-header">
          <h2>Dashboard - {settings.userName}</h2>
        </div>
        <div className="card">
          <h3>Aucune donnée</h3>
          <p>Ajoute des objectifs pour afficher les statistiques.</p>
        </div>
      </div>
    );
  }

  // Affichage des statistiques ( data affichagee )
  return (
    <div className="fade-in">
      <div className="dashboard-header">
        <h2>Dashboard - {settings.userName}</h2>
        <span>ZOOM NOTE</span>
      </div>

      <div className="stats-grid">
        <div className="stat-card card stat-urgent">
          <span>Urgent</span>
          <h2>{calculatePercentage(urgent)}%</h2>
        </div>

        <div className="stat-card card stat-standard">
          <span>Standard</span>
          <h2>{calculatePercentage(standard)}%</h2>
        </div>

        <div className="stat-card card stat-done">
          <span>Terminé</span>
          <h2>{calculatePercentage(done)}%</h2>
        </div>
      </div>

      <div className="stats-grid">
        <div className="card">
          <span>Total Objectifs</span>
          <h2>{total}</h2>
        </div>

        <div className="card">
          <span>Objectifs Terminés</span>
          <h2>{done}</h2>
        </div>
      </div>
    </div>
  );
}