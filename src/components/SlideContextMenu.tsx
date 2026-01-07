import React, { useEffect, useRef } from "react";
import { usePresentation } from "../hooks/usePresentation";

interface SlideContextMenuProps {
  x: number;
  y: number;
  slideId: string;
  onClose: () => void;
}

const SlideContextMenu: React.FC<SlideContextMenuProps> = ({
                                                             x,
                                                             y,
                                                             slideId,
                                                             onClose,
                                                           }) => {
  const { removeSlide, addConsoleEntry, slides } = usePresentation();
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        onClose();
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [onClose]);

  const handleDelete = () => {
    if (slides.length > 1) {
      removeSlide(slideId);
      addConsoleEntry(`Слайд удален через контекстное меню: ID=${slideId}`, "event");
    } else {
      addConsoleEntry("Нельзя удалить последний слайд", "warning");
    }
    onClose();
  };

  const handleDuplicate = () => {
    addConsoleEntry(`Дублирование слайда: ID=${slideId}`, "event");
    onClose();
  };

  return (
      <div
          ref={menuRef}
          className="context-menu slide-context-menu"
          style={{ left: `${x}px`, top: `${y}px` }}
      >
        <div className="context-menu-item" onClick={handleDuplicate}>
          <i className="fas fa-copy"></i>
          <span>Дублировать слайд</span>
        </div>
        <div className="context-menu-item" onClick={() => {}}>
          <i className="fas fa-edit"></i>
          <span>Переименовать слайд</span>
        </div>
        <div className="context-menu-divider"></div>
        <div className="context-menu-item danger" onClick={handleDelete}>
          <i className="fas fa-trash"></i>
          <span>Удалить слайд</span>
        </div>
      </div>
  );
};

export default SlideContextMenu;