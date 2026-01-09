import React, {useState, useRef, useEffect, useCallback} from "react";
import CanvasObject from "./CanvasObject";
import { usePresentation } from "../hooks/usePresentation";
import { isImage } from "../Modules/Slide";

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

  const [draggedObjectId, setDraggedObjectId] = useState<string | null>(null);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [objectStartPos, setObjectStartPos] = useState({ x: 0, y: 0 });
  const [isResizing, setIsResizing] = useState(false);
  const [resizeCorner, setResizeCorner] = useState<string | null>(null);
  const [objectStartSize, setObjectStartSize] = useState({ width: 0, height: 0 });
  const [resizingObjectId, setResizingObjectId] = useState<string | null>(null);

  const workspaceRef = useRef<HTMLDivElement>(null);

  const handleMouseDownOnObject = (e: React.MouseEvent, objectId: string) => {
    e.stopPropagation();

    const target = e.target as HTMLElement;

    if (target.classList.contains('resize-handle')) {
      setIsResizing(true);
      setIsResizingObject(true);
      setResizingObjectId(objectId);
      setResizeCorner(target.dataset.corner || null);

      const object = currentSlide.objects.find(obj => obj.id === objectId);
      if (object) {
        setObjectStartSize({ ...object.rectangle.size });
        setObjectStartPos({ ...object.rectangle.coordinates });
        setDragStart({ x: e.clientX, y: e.clientY });
      }
    } else {
      setDraggedObjectId(objectId);
      setIsDraggingObject(true);
      setDragStart({ x: e.clientX, y: e.clientY });

      const object = currentSlide.objects.find(obj => obj.id === objectId);
      if (object) {
        setObjectStartPos({ ...object.rectangle.coordinates });
      }

      if (selectedObjectId !== objectId) {
        const isCtrlPressed = e.ctrlKey || e.metaKey;
        selectObject(objectId, isCtrlPressed);
      }
    }
  };

  //вынести в кастомный гхук и разделить resize и move
  const handleMouseMove = useCallback((e: MouseEvent) => {
    const defaultShift = 150;

    let deltaX = e.clientX - dragStart.x;
    let deltaY = e.clientY - dragStart.y;

    if (draggedObjectId) {
      const newX = objectStartPos.x + deltaX;
      const newY = objectStartPos.y + deltaY;

      if (selectedSlideObjects.length > 1) {
        const lastSelectedObjectId = selectedSlideObjects[selectedSlideObjects.length - 1];
        const lastObject = currentSlide.objects.find(obj => obj.id === lastSelectedObjectId);
        if (lastObject) {
          const objectPos = lastObject.rectangle.coordinates;
          const objectDimensions = lastObject.rectangle.size;
          deltaX = e.clientX - objectPos.x - objectDimensions.width / 2 - defaultShift * 2;
          deltaY = e.clientY - objectPos.y - objectDimensions.height / 2 - defaultShift;
        }
        selectedSlideObjects.forEach(objectId => {
          const object = currentSlide.objects.find(obj => obj.id === objectId);
          if (object) {
            const objectPos = object.rectangle.coordinates;
            updateObjectPosition(objectId, {
              x: objectPos.x + deltaX,
              y: objectPos.y + deltaY,
            });
          }
        });
      } else {
        updateObjectPosition(draggedObjectId, { x: newX, y: newY });
      }
    } else if (isResizing && resizeCorner && resizingObjectId) {
      const object = currentSlide.objects.find(obj => obj.id === resizingObjectId);
      if (!object) return;

      let newWidth = objectStartSize.width;
      let newHeight = objectStartSize.height;
      let newX = objectStartPos.x;
      let newY = objectStartPos.y;

      switch (resizeCorner) {
        case 'nw':
          newWidth = Math.max(50, objectStartSize.width - deltaX);
          newHeight = Math.max(20, objectStartSize.height - deltaY);
          newX = objectStartPos.x + deltaX;
          newY = objectStartPos.y + deltaY;
          break;
        case 'n':
          newHeight = Math.max(20, objectStartSize.height - deltaY);
          newY = objectStartPos.y + deltaY;
          break;
        case 'ne':
          newWidth = Math.max(50, objectStartSize.width + deltaX);
          newHeight = Math.max(20, objectStartSize.height - deltaY);
          newY = objectStartPos.y + deltaY;
          break;
        case 'w':
          newWidth = Math.max(50, objectStartSize.width - deltaX);
          newX = objectStartPos.x + deltaX;
          break;
        case 'e':
          newWidth = Math.max(50, objectStartSize.width + deltaX);
          break;
        case 'sw':
          newWidth = Math.max(50, objectStartSize.width - deltaX);
          newHeight = Math.max(20, objectStartSize.height + deltaY);
          newX = objectStartPos.x + deltaX;
          break;
        case 's':
          newHeight = Math.max(20, objectStartSize.height + deltaY);
          break;
        case 'se':
          newWidth = Math.max(50, objectStartSize.width + deltaX);
          newHeight = Math.max(20, objectStartSize.height + deltaY);
          break;
      }

      if (!isImage(object) && newHeight < 20) {
        newHeight = 20;
      }

      updateObjectSize(resizingObjectId, { width: newWidth, height: newHeight });

      if (newX !== objectStartPos.x || newY !== objectStartPos.y) {
        updateObjectPosition(resizingObjectId, { x: newX, y: newY });
      }
    }
  }, [
    draggedObjectId,
    dragStart.x,
    dragStart.y,
    objectStartPos,
    selectedSlideObjects,
    currentSlide.objects,
    updateObjectPosition,
    isResizing,
    resizeCorner,
    resizingObjectId,
    objectStartSize,
    updateObjectSize
  ]);

  const handleMouseUp = useCallback(() => {
    if (draggedObjectId) {
      setIsDraggingObject(false);
      setDraggedObjectId(null);
      addConsoleEntry(`Объект перемещен: ID=${draggedObjectId}`, 'event');
    }

    if (isResizing && resizingObjectId) {
      setIsResizing(false);
      setIsResizingObject(false);
      setResizeCorner(null);
      setResizingObjectId(null);
      addConsoleEntry(`Размер объекта изменен: ID=${resizingObjectId}`, 'event');
    }
  }, [
    draggedObjectId,
    isResizing,
    resizingObjectId,
    setIsDraggingObject,
    setIsResizingObject,
    addConsoleEntry
  ]);

  useEffect(() => {
    const handleGlobalMouseMove = (e: MouseEvent) => handleMouseMove(e);
    const handleGlobalMouseUp = () => handleMouseUp();

    if (draggedObjectId || isResizing) {
      document.addEventListener('mousemove', handleGlobalMouseMove);
      document.addEventListener('mouseup', handleGlobalMouseUp);
    }

    return () => {
      document.removeEventListener('mousemove', handleGlobalMouseMove);
      document.removeEventListener('mouseup', handleGlobalMouseUp);
    };
  }, [draggedObjectId, isResizing, dragStart, objectStartPos, objectStartSize, resizeCorner, resizingObjectId, handleMouseMove, handleMouseUp]);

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