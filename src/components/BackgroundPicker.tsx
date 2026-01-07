import React from "react";
import { usePresentation } from "../hooks/usePresentation";
import { testBackgrounds } from "../testData";
import { type Background } from "../Modules/Slide.ts";

const BackgroundPicker: React.FC = () => {
  const { updateBackground, addConsoleEntry } = usePresentation();
  const [isOpen, setIsOpen] = React.useState(false);

  const handleBackgroundSelect = (background: Background) => {
    updateBackground(background);
    setIsOpen(false);
    addConsoleEntry(`Фон изменен на: ${background.body}`, "event");
  };

  return (
      <div className="background-picker">
        <button
            className="tool-btn"
            onClick={() => setIsOpen(!isOpen)}
            style={{ borderLeftColor: "#e74c3c" }}
        >
          <i className="fas fa-palette"></i>
          <span>Выбрать фон</span>
        </button>

        {isOpen && (
            <div className="background-picker-dropdown">
              <div className="background-grid">
                {Object.values(testBackgrounds).map((bg) => (
                    <div
                        key={bg.id}
                        className="background-option"
                        onClick={() => handleBackgroundSelect(bg)}
                        style={{
                          backgroundImage: `url('${bg.body}')`,
                          backgroundSize: 'cover',
                          backgroundPosition: 'center',
                        }}
                        title={bg.body}
                    >
                      <div className="background-overlay">
                        <i className="fas fa-check"></i>
                      </div>
                    </div>
                ))}
              </div>
            </div>
        )}
      </div>
  );
};

export default BackgroundPicker;