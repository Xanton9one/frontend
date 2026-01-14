import React, { useState, useCallback } from 'react';
import { type Slide } from '../Modules/Slide';

interface UseSlideDragAndDropProps {
  selectedSlides: string[];
  slides: Slide[];
  moveSlide: (slideId: string, newPosition: number) => void;
  moveMultipleSlides: (slideIds: string[], newPosition: number) => void;
  setIsDraggingSlide: (isDragging: boolean) => void;
  addConsoleEntry: (message: string, type?: 'event' | 'info' | 'warning' | 'error') => void;
}

export const useSlideDragAndDrop = ({
  selectedSlides,
  slides,
  moveSlide,
  moveMultipleSlides,
  setIsDraggingSlide,
  addConsoleEntry
}: UseSlideDragAndDropProps) => {
  const [draggedSlideId, setDraggedSlideId] = useState<string | null>(null);
  const [dragOverIndex, setDragOverIndex] = useState<number | null>(null);

  const startSlideDrag = useCallback((e: React.DragEvent, slideId: string, index: number) => {
    const selectedIds = selectedSlides.length > 0 ? selectedSlides : [slideId];

    e.dataTransfer.setData('text/plain', JSON.stringify(selectedIds));
    e.dataTransfer.setData('application/slide-index', index.toString());
    e.dataTransfer.setData('application/multiple', (selectedIds.length > 1).toString());

    setDraggedSlideId(slideId);
    setIsDraggingSlide(true);
    e.dataTransfer.effectAllowed = 'move';

    document.querySelectorAll('.slide-preview-item').forEach((elem) => {
      const slideIdAttr = elem.getAttribute('data-slide-id');
      if (slideIdAttr && selectedIds.includes(slideIdAttr)) {
        (elem.parentElement as HTMLElement).style.opacity = '0.7';
      }
    });

    selectedIds.forEach(id => {
      const element = document.querySelector(`[data-slide-id="${id}"]`);
      if (element) {
        element.classList.add('dragging-multiple');
      }
    });
  }, [selectedSlides, setIsDraggingSlide]);

  const handleSlideDragOver = useCallback((e: React.DragEvent, index: number) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';

    if (dragOverIndex !== index) {
      setDragOverIndex(index);
    }
  }, [dragOverIndex]);

  const handleSlideDrop = useCallback((e: React.DragEvent, dropIndex: number) => {
    e.preventDefault();

    const draggedSlideIdsStr = e.dataTransfer.getData('text/plain');
    const isMultiple = e.dataTransfer.getData('application/multiple') === 'true';

    if (!draggedSlideIdsStr)
      return;

    const draggedSlideIds: string[] = JSON.parse(draggedSlideIdsStr) as string[];

    document.querySelectorAll('.slide-preview-item').forEach((el) => {
      (el.parentElement as HTMLElement).style.opacity = '1';
    });

    if (draggedSlideIds.length === 0)
      return;

    if (isMultiple && draggedSlideIds.length > 1) {
      const selectedIndices = draggedSlideIds
          .map(id => slides.findIndex(s => s.id === id))
          .filter(idx => idx !== -1)
          .sort((a, b) => a - b);

      const dropWillBeInsideSelection = selectedIndices.some(() => {
        return selectedIndices.includes(dropIndex) || selectedIndices.includes(dropIndex - 1);
      });

      if (dropWillBeInsideSelection) {
        setDragOverIndex(null);
        setDraggedSlideId(null);
        setIsDraggingSlide(false);
        return;
      }

      const removedBeforeDrop = selectedIndices.filter(idx => idx < dropIndex).length;
      const adjustedDropIndex = Math.max(0, dropIndex - removedBeforeDrop);

      moveMultipleSlides(draggedSlideIds, adjustedDropIndex);
      addConsoleEntry(`Перемещено слайдов: ${selectedIndices.length}`, 'event');
    } else {
      const draggedId = draggedSlideIds[0];
      const draggedIdx = slides.findIndex(s => s.id === draggedId);

      if (draggedIdx !== -1 && draggedIdx !== dropIndex) {
        let targetPosition;

        if (dropIndex === 0) {
          targetPosition = 0;
        } else if (dropIndex >= slides.length) {
          targetPosition = slides.length - 1;
        } else if (draggedIdx < dropIndex) {
          targetPosition = dropIndex - 1;
        } else {
          targetPosition = dropIndex;
        }

        moveSlide(draggedId, targetPosition);
      }
    }

    setDragOverIndex(null);
    setDraggedSlideId(null);
    setIsDraggingSlide(false);
  }, [
    slides,
    moveSlide,
    moveMultipleSlides,
    setIsDraggingSlide,
    addConsoleEntry
  ]);

  const endSlideDrag = useCallback(() => {
    document.querySelectorAll('.dragging-multiple').forEach(el => {
      el.classList.remove('dragging-multiple');
    });

    setDragOverIndex(null);
    setDraggedSlideId(null);
    setIsDraggingSlide(false);
  }, [setIsDraggingSlide]);

  const handleSlideDragLeave = useCallback(() => {
    setDragOverIndex(null);
  }, []);

  return {
    startSlideDrag,
    handleSlideDragOver,
    handleSlideDrop,
    endSlideDrag,
    handleSlideDragLeave,
    draggedSlideId,
    dragOverIndex
  };
};