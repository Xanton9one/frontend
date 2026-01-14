import React, { useRef } from "react";
import CanvasObject from "./CanvasObject";
import { usePresentation } from "../hooks/usePresentation";
import { useObjectDragAndDrop } from "../hooks/useObjectDragAndDrop";

const Workspace: React.FC = () => {
  const {
    currentSlide,
    selectedObjectId,
    selectedSlideObjects,
    updateObjectPosition,
    updateObjectSize,
    selectObject,
    setIsDraggingObject,
    setIsResizingObject,
    addConsoleEntry,
  } = usePresentation();

  const workspaceRef = useRef<HTMLDivElement>(null);

  const { startDragging } = useObjectDragAndDrop({
    updateObjectPosition,
    updateObjectSize,
    addConsoleEntry,
    currentSlide,
    selectedSlideObjects,
    setIsDraggingObject,
    setIsResizingObject,
  });

  const handleMouseDownOnObject = (e: React.MouseEvent, objectId: string) => {
    e.stopPropagation();

    const object = currentSlide.objects.find(obj => obj.id === objectId);
    if (!object) return;

    const target = e.target as HTMLElement;

    if (!target.classList.contains('resize-handle')) {
      if (selectedObjectId !== objectId) {
        const isCtrlPressed = e.ctrlKey || e.metaKey;
        selectObject(objectId, isCtrlPressed);
      }
    }

    startDragging(e, objectId, object.rectangle.coordinates);
  };

  const handleCanvasClick = () => {
    selectObject(null);
  };

  const handleObjectSelect = (e: React.MouseEvent, objectId: string) => {
    const isCtrlPressed = e.ctrlKey || e.metaKey;
    selectObject(objectId, isCtrlPressed);
  };

  const isEmpty = !currentSlide || currentSlide.objects.length === 0;
  const bgStyle = {
    backgroundImage: `url('${currentSlide.background.body}')`,
    backgroundSize: "cover",
    backgroundPosition: "center",
  };

  return (
      <div className="workspace">
        <div className="workspace-header">
          <h3>
            <i className="fas fa-edit"></i> Рабочая область
          </h3>
          <div className="slide-info">
            <span className="slide-id-display">ID: {currentSlide.id}</span>
            <span className="objects-count-display">
            <i className="fas fa-cube"></i> {currentSlide.objects.length} объектов
              {selectedSlideObjects.length > 0 && ` (выбрано: ${selectedSlideObjects.length})`}
          </span>
          </div>
        </div>

        <div
            className="slide-canvas"
            onClick={handleCanvasClick}
            style={bgStyle}
            data-slide-id={currentSlide.id}
            ref={workspaceRef}
        >
          {!currentSlide ? (
              <div className="empty-canvas">
                <i className="fas fa-exclamation-triangle fa-3x"></i>
                <p>Нет доступных слайдов</p>
                <p className="hint">
                  Добавьте слайд с помощью панели инструментов
                </p>
              </div>
          ) : isEmpty ? (
              <div className="empty-canvas">
                <i className="fas fa-image fa-3x"></i>
                <p>На этом слайде нет объектов</p>
                <p className="hint">
                  Добавьте объекты с помощью панели инструментов
                </p>
              </div>
          ) : (
              currentSlide.objects.map((obj) => (
                  <CanvasObject
                      key={`${currentSlide.id}-${obj.id}`}
                      object={obj}
                      isSelected={selectedObjectId === obj.id}
                      isMultiSelected={selectedSlideObjects.includes(obj.id)}
                      onClick={(e: React.MouseEvent) => handleObjectSelect(e, obj.id)}
                      onMouseDown={(e: React.MouseEvent) => handleMouseDownOnObject(e, obj.id)}
                  />
              ))
          )}
        </div>
      </div>
  );
};

export default Workspace;