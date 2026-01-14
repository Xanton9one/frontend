import React, { useCallback, useState, useEffect, useRef } from 'react';
import { type Slide, type Coordinates, type Size } from '../Modules/Slide';

interface UseObjectDragAndDropProps {
  updateObjectPosition: (objectId: string, coordinates: Coordinates) => void;
  updateObjectSize: (objectId: string, size: Size) => void;
  addConsoleEntry: (message: string, type?: 'event' | 'info' | 'warning' | 'error') => void;
  currentSlide: Slide;
  selectedSlideObjects: string[];
  setIsDraggingObject: (isDragging: boolean) => void;
  setIsResizingObject: (isResizing: boolean) => void;
}

export const useObjectDragAndDrop = ({
  updateObjectPosition,
  updateObjectSize,
  addConsoleEntry,
  currentSlide,
  selectedSlideObjects,
  setIsDraggingObject,
  setIsResizingObject
}: UseObjectDragAndDropProps) => {
  const [draggedObjectId, setDraggedObjectId] = useState<string | null>(null);
  const [resizingObjectId, setResizingObjectId] = useState<string | null>(null);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [objectStartPos, setObjectStartPos] = useState({ x: 0, y: 0 });
  const [objectStartSize, setObjectStartSize] = useState({ width: 0, height: 0 });
  const [resizeCorner, setResizeCorner] = useState<string | null>(null);

  const isDragging = useRef(false);
  const isResizing = useRef(false);

  const startDragging = useCallback((e: React.MouseEvent, objectId: string, startPos: Coordinates) => {
    e.stopPropagation();

    const target = e.target as HTMLElement;

    if (target.classList.contains('resize-handle')) {
      isResizing.current = true;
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
      isDragging.current = true;
      setIsDraggingObject(true);
      setDraggedObjectId(objectId);
      setDragStart({ x: e.clientX, y: e.clientY });
      setObjectStartPos({ ...startPos });
    }
  }, [currentSlide, setIsDraggingObject, setIsResizingObject]);

  const handleMouseMove = useCallback((e: MouseEvent) => {
    if (isDragging.current && draggedObjectId) {
      const deltaX = e.clientX - dragStart.x;
      const deltaY = e.clientY - dragStart.y;

      const newX = objectStartPos.x + deltaX;
      const newY = objectStartPos.y + deltaY;

      if (selectedSlideObjects.length > 1) {
        const defaultShift = 150;
        const lastSelectedObjectId = selectedSlideObjects[selectedSlideObjects.length - 1];
        const lastObject = currentSlide.objects.find(obj => obj.id === lastSelectedObjectId);

        if (lastObject) {
          const objectPos = lastObject.rectangle.coordinates;
          const objectDimensions = lastObject.rectangle.size;
          const adjustedDeltaX = e.clientX - objectPos.x - objectDimensions.width / 2 - defaultShift * 2;
          const adjustedDeltaY = e.clientY - objectPos.y - objectDimensions.height / 2 - defaultShift;

          selectedSlideObjects.forEach(objectId => {
            const object = currentSlide.objects.find(obj => obj.id === objectId);
            if (object) {
              const objectPos = object.rectangle.coordinates;
              updateObjectPosition(objectId, {
                x: objectPos.x + adjustedDeltaX,
                y: objectPos.y + adjustedDeltaY,
              });
            }
          });
        }
      } else {
        updateObjectPosition(draggedObjectId, { x: newX, y: newY });
      }
    } else if (isResizing.current && resizeCorner && resizingObjectId) {
      const object = currentSlide.objects.find(obj => obj.id === resizingObjectId);
      if (!object)
        return;

      const deltaX = e.clientX - dragStart.x;
      const deltaY = e.clientY - dragStart.y;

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

      updateObjectSize(resizingObjectId, { width: newWidth, height: newHeight });

      if (newX !== objectStartPos.x || newY !== objectStartPos.y) {
        updateObjectPosition(resizingObjectId, { x: newX, y: newY });
      }
    }
  }, [
    draggedObjectId,
    dragStart,
    objectStartPos,
    objectStartSize,
    resizingObjectId,
    resizeCorner,
    selectedSlideObjects,
    currentSlide,
    updateObjectPosition,
    updateObjectSize
  ]);

  const stopInteraction = useCallback(() => {
    if (isDragging.current && draggedObjectId) {
      setIsDraggingObject(false);
      setDraggedObjectId(null);
      addConsoleEntry(`Объект перемещен: ID=${draggedObjectId}`, 'event');
    }

    if (isResizing.current && resizingObjectId) {
      setIsResizingObject(false);
      setResizingObjectId(null);
      setResizeCorner(null);
      addConsoleEntry(`Размер объекта изменен: ID=${resizingObjectId}`, 'event');
    }

    isDragging.current = false;
    isResizing.current = false;
  }, [
    draggedObjectId,
    resizingObjectId,
    setIsDraggingObject,
    setIsResizingObject,
    addConsoleEntry
  ]);

  useEffect(() => {
    if (isDragging.current || isResizing.current) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', stopInteraction);

      return () => {
        document.removeEventListener('mousemove', handleMouseMove);
        document.removeEventListener('mouseup', stopInteraction);
      };
    }
  }, [handleMouseMove, stopInteraction]);

  return {
    startDragging,
    isDragging: isDragging.current,
    isResizing: isResizing.current
  };
};