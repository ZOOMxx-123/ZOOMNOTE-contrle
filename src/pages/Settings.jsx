import { useContext } from "react";
import { DataContext } from "../context/DataContext";

export default function Settings() {
  const { objectifs, settings, setSettings } = useContext(DataContext);

  // Export data 
  const exportJSON = () => {
    const data = {
      objectifs,
      settings,
      exportDate: new Date().toISOString()
    };

    // Create JSON file
    const jsonString = JSON.stringify(data, null, 2);
    const blob = new Blob([jsonString], { type: "application/json" });
    const url = URL.createObjectURL(blob);

    // Download file

    const a = document.createElement("a");
    a.href = url;
    a.download = `zoom_note_backup_${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  // Import data 
  const importJSON = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    
    reader.onload = (event) => {
      try {
        const data = JSON.parse(event.target.result);
        
        if (data.settings) {
          setSettings(data.settings);
        }
        //
        if (data.objectifs) {
          localStorage.setItem("zoom_objectifs", JSON.stringify(data.objectifs));
          window.location.reload();
        }
      } catch (error) {
        alert("Erreur lors de l'import : fichier JSON invalide");
        console.error("Import error:", error);
      }
    };
    
    reader.readAsText(file);
  };

  return (
    <div className="fade-in">
      <h2 className="page-title">⚙️ Paramètres</h2>
      
      <div className="settings-form">
        <div className="settings-group">
          <label>Nom d'utilisateur</label>
          <input
            type="text"
            className="input"
            value={settings.userName}
            onChange={(e) => setSettings({ ...settings, userName: e.target.value })}
            placeholder="Entrez votre nom"
          />
        </div>

        <div className="settings-group">
          <label>Date de début</label>
          <input
            type="date"
            className="input"
            value={settings.startDate}
            onChange={(e) => setSettings({ ...settings, startDate: e.target.value })}
          />
        </div>

        <div className="settings-actions">
          <button className="btn" onClick={exportJSON}>
            📥 Exporter les données
          </button>
          
          <div style={{ position: 'relative' }}>
            <label htmlFor="import-file" className="btn btn-secondary">
              📤 Importer des données
            </label>
            <input
              id="import-file"
              type="file"
              accept=".json"
              onChange={importJSON}
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                opacity: 0,
                cursor: 'pointer'
              }}
            />
          </div>
        </div>

        <div className="card" style={{ marginTop: '30px' }}>
          <h3>Informations</h3>
          <p>Nombre d'objectifs : {objectifs.length}</p>
          <p>Version : 1.21.12</p>
        </div>
      </div>
    </div>
  );
}