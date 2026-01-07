import React from "react";

interface ConsoleEntry {
  id: string;
  timestamp: string;
  message: string;
  type: "event" | "info" | "warning" | "error";
}

interface ConsolePanelProps {
  entries: ConsoleEntry[];
  onClear: () => void;
}

const ConsolePanel: React.FC<ConsolePanelProps> = ({ entries, onClear }) => {
  const getTypeIcon = (type: string) => {
    switch (type) {
      case "event":
        return "fas fa-bell";
      case "info":
        return "fas fa-info-circle";
      case "warning":
        return "fas fa-exclamation-triangle";
      case "error":
        return "fas fa-exclamation-circle";
      default:
        return "fas fa-terminal";
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case "event":
        return "#3498db";
      case "info":
        return "#2ecc71";
      case "warning":
        return "#f39c12";
      case "error":
        return "#e74c3c";
      default:
        return "#95a5a6";
    }
  };

  return (
      <div className="console-panel">
        <div className="console-header">
          <h3>
            <i className="fas fa-terminal"></i> Консоль событий
            <span className="entries-count">{entries.length} записей</span>
          </h3>
          <button className="clear-btn" onClick={onClear}>
            <i className="fas fa-broom"></i> Очистить
          </button>
        </div>

        <div className="console-output">
          {entries.length === 0 ? (
              <div className="empty-console">
                <i className="fas fa-terminal fa-2x"></i>
                <p>Нет записей</p>
                <p className="hint">
                  Выполняйте действия в приложении для отображения событий
                </p>
              </div>
          ) : (
              entries.map((entry) => (
                  <div
                      key={entry.id}
                      className="console-entry"
                      style={{ borderLeftColor: getTypeColor(entry.type) }}
                  >
                    <div className="entry-header">
                      <i
                          className={getTypeIcon(entry.type)}
                          style={{ color: getTypeColor(entry.type) }}
                      ></i>
                      <span className="timestamp">{entry.timestamp}</span>
                      <span className="entry-type">{entry.type.toUpperCase()}</span>
                    </div>
                    <div className="entry-message">{entry.message}</div>
                  </div>
              ))
          )}
        </div>

        <div className="console-footer">
          <div className="legend">
            <div className="legend-item">
              <span className="legend-color event"></span>
              <span>События</span>
            </div>
            <div className="legend-item">
              <span className="legend-color info"></span>
              <span>Информация</span>
            </div>
            <div className="legend-item">
              <span className="legend-color warning"></span>
              <span>Предупреждения</span>
            </div>
          </div>
        </div>
      </div>
  );
};

export default ConsolePanel;