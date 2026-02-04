import { useContext, useState } from "react";
import { DataContext } from "../context/DataContext";

export default function Objectives() {
  const { objectifs, addObjectif, moveObjectif, deleteObjectif, updateObjectif } = useContext(DataContext);
  const [input, setInput] = useState("");

  // Composant pour une colonne de tâches
  const Column = ({ title, priority, status }) => {
    const filteredTasks = objectifs.filter(obj => 
      obj.priority === priority && obj.status === status
    );

    return (
      <div className="column">
        <h3>{title} ({filteredTasks.length})</h3>
        {filteredTasks.map(obj => (
          <div key={obj.id} className="task-item card">
            <input
              type="text"
              className="input"
              value={obj.title}
              onChange={(e) => updateObjectif(obj.id, e.target.value)}
              onBlur={(e) => updateObjectif(obj.id, e.target.value)}
            />
            
            <div className="task-actions">
              <button 
                className="task-btn"
                onClick={() => moveObjectif(obj.id, "pending", "urgent")}
                title="Marquer comme urgent"
              >
                🔥
              </button>
              <button 
                className="task-btn"
                onClick={() => moveObjectif(obj.id, "pending", "standard")}
                title="Marquer comme standard"
              >
                📅
              </button>
              <button 
                className="task-btn"
                onClick={() => moveObjectif(obj.id, "completed", "standard")}
                title="Marquer comme terminé"
              >
                ✅
              </button>
              <button 
                className="task-btn"
                onClick={() => deleteObjectif(obj.id)}
                title="Supprimer"
              >
                🗑
              </button>
            </div>
          </div>
        ))}
      </div>
    );
  };

  const handleAddTask = () => {
    if (!input.trim()) return;
    addObjectif(input);
    setInput("");
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      handleAddTask();
    }
  };

  return (
    <div className="fade-in">
      <h2 className="page-title">Mes Objectifs</h2>
      
      <div className="task-form">
        <input
          type="text"
          className="input"
          placeholder="Ajouter un nouvel objectif..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={handleKeyPress}
        />
        <button className="btn" onClick={handleAddTask}>
          +
        </button>
      </div>

      <div className="columns-grid">
        <Column 
          title="Urgent" 
          priority="urgent" 
          status="pending" 
        />
        
        <Column 
          title="Standard" 
          priority="standard" 
          status="pending" 
        />
        
        <Column 
          title="Terminé" 
          priority="standard" 
          status="completed" 
        />
      </div>
    </div>
  );
}