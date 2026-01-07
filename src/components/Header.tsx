import React, { useState } from "react";
import { usePresentation } from "../hooks/usePresentation";

const Header: React.FC = () => {
  const { presentation, renamePresentation, addConsoleEntry } = usePresentation();
  const [isEditing, setIsEditing] = useState(false);
  const [tempName, setTempName] = useState(presentation.name);

  const handleNameSubmit = () => {
    if (tempName.trim()) {
      renamePresentation(tempName);
    }
    setIsEditing(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleNameSubmit();
    } else if (e.key === "Escape") {
      setTempName(presentation.name);
      setIsEditing(false);
    }
  };

  const handleSave = () => {
    addConsoleEntry("Презентация сохранена", "event");
    console.log("Сохранение презентации:", presentation);
  };

  const handleExport = () => {
    addConsoleEntry("Презентация экспортирована", "event");
    console.log("Экспорт презентации:", presentation);
  };

  return (
      <header className="app-header">
        <div className="logo">
          <i className="fas fa-slideshare"></i>
          <span>Presentation App</span>
        </div>

        <div className="presentation-title">
          <i className="fas fa-file-powerpoint"></i>
          {isEditing ? (
              <input
                  type="text"
                  value={tempName}
                  onChange={(e) => setTempName(e.target.value)}
                  onBlur={handleNameSubmit}
                  onKeyDown={handleKeyDown}
                  autoFocus
                  className="title-input"
              />
          ) : (
              <div
                  className="title-display"
                  onClick={() => {
                    setIsEditing(true);
                    setTempName(presentation.name);
                  }}
                  title="Нажмите для редактирования"
              >
                {presentation.name}
              </div>
          )}
        </div>

        <div className="header-actions">
          <button className="header-btn" onClick={handleSave}>
            <i className="fas fa-save"></i> Сохранить
          </button>
          <button className="header-btn" onClick={handleExport}>
            <i className="fas fa-download"></i> Экспорт
          </button>
        </div>
      </header>
  );
};

export default Header;
