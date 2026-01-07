import React, { useState, useRef } from "react";
import SlidePreview from "./SlidePreview";
import { usePresentation } from "../hooks/usePresentation";

const SlidesPanel: React.FC = () => {
  const {
    slides,
    currentSlideIndex,
    selectedSlides,
    selectSlide,
    addSlide,
    moveSlide,
    moveMultipleSlides,
    selectSlideForMultiSelect,
    clearSelectedSlides,
    setIsDraggingSlide,
    addConsoleEntry
  } = usePresentation();

  const [draggedSlideId, setDraggedSlideId] = useState<string | null>(null);
  const [dragOverIndex, setDragOverIndex] = useState<number | null>(null);
  const slidesListRef = useRef<HTMLDivElement>(null);

  const handleSlideDragLeave = () => {
    setDragOverIndex(null);
  };

  const handleSlideDragStart = (e: React.DragEvent, slideId: string, index: number) => {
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
  };

  const handleSlideDragOver = (e: React.DragEvent, index: number) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';

    if (dragOverIndex !== index) {
      setDragOverIndex(index);
    }
  };

  const handleSlideDrop = (e: React.DragEvent, dropIndex: number) => {
    e.preventDefault();

    const draggedSlideIdsStr = e.dataTransfer.getData('text/plain');
    const isMultiple = e.dataTransfer.getData('application/multiple') === 'true';

    if (!draggedSlideIdsStr) return;

    const draggedSlideIds: string[] = JSON.parse(draggedSlideIdsStr) as string[];

    document.querySelectorAll('.slide-preview-item').forEach((el) => {
      (el.parentElement as HTMLElement).style.opacity = '1';
    });

    if (draggedSlideIds.length === 0) return;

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

      const slidesToMove = selectedIndices.map(idx => slides[idx]);

      const removedBeforeDrop = selectedIndices.filter(idx => idx < dropIndex).length;
      const adjustedDropIndex = Math.max(0, dropIndex - removedBeforeDrop);

      moveMultipleSlides(draggedSlideIds, adjustedDropIndex);

      addConsoleEntry(`Перемещено слайдов: ${slidesToMove.length}`, 'event');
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
  };

  const handleDragEnd = () => {
    document.querySelectorAll('.dragging-multiple').forEach(el => {
      el.classList.remove('dragging-multiple');
    });

    setDragOverIndex(null);
    setDraggedSlideId(null);
    setIsDraggingSlide(false);
  };

  const handleSlideClick = (index: number, e: React.MouseEvent) => {
    if (e.ctrlKey || e.metaKey) {
      selectSlideForMultiSelect(slides[index].id);
    } else if (e.shiftKey && selectedSlides.length > 0) {
      const lastSelectedIndex = slides.findIndex(s => s.id === selectedSlides[selectedSlides.length - 1]);
      const start = Math.min(lastSelectedIndex, index);
      const end = Math.max(lastSelectedIndex, index);

      clearSelectedSlides();
      for (let i = start; i <= end; i++) {
        selectSlideForMultiSelect(slides[i].id);
      }
    } else {
      clearSelectedSlides();
      selectSlideForMultiSelect(slides[index].id);
      selectSlide(index);
    }
  };

  const handleAddSlide = () => {
    addSlide(slides.length);
  };

  return (
      <div className="slides-panel">
        <h3>
          <i className="fas fa-layer-group"></i> Слайды
          <span className="counter">{slides.length}</span>
        </h3>

        <div className="slides-list" ref={slidesListRef}>
          {slides.map((slide, index) => (
              <React.Fragment key={slide.id}>
                {dragOverIndex === index && (
                    <div
                        className="drop-indicator"
                        style={{
                          height: '20px',
                          backgroundColor: '#3498db',
                          margin: '2px 0',
                          borderRadius: '2px',
                          transition: 'all 0.2s',
                        }}
                    />
                )}
                <div
                    draggable
                    onDragStart={(e) => handleSlideDragStart(e, slide.id, index)}
                    onDragOver={(e) => handleSlideDragOver(e, index)}
                    onDrop={(e) => handleSlideDrop(e, index)}
                    onDragLeave={handleSlideDragLeave}
                    onDragEnd={handleDragEnd}
                    style={{
                      opacity: draggedSlideId === slide.id ? 0.7 : 1,
                      backgroundColor: selectedSlides.includes(slide.id)
                          ? 'rgba(52, 152, 219, 0.1)'
                          : 'transparent',
                      border: selectedSlides.includes(slide.id) ? '2px solid #3498db' : 'none',
                      borderRadius: '4px',
                      transform: dragOverIndex === index ? 'translateY(2px)' : 'none',
                    }}
                >
                  <SlidePreview
                      slide={slide}
                      index={index}
                      isActive={index === currentSlideIndex}
                      isSelected={selectedSlides.includes(slide.id)}
                      onClick={(e) => handleSlideClick(index, e)}
                  />
                </div>
              </React.Fragment>
          ))}

          {dragOverIndex === slides.length && (
              <div
                  className="drop-indicator"
                  style={{
                    height: '4px',
                    backgroundColor: '#3498db',
                    margin: '2px 0',
                    borderRadius: '2px',
                    transition: 'all 0.2s',
                  }}
              />
          )}

          <div
              className="drop-target-end"
              onDragOver={(e) => {
                e.preventDefault();
                if (dragOverIndex !== slides.length) {
                  setDragOverIndex(slides.length);
                }
              }}
              onDragLeave={() => {}}
              onDrop={(e) => handleSlideDrop(e, slides.length)}
              onDragEnd={handleDragEnd}
              style={{
                height: '30px',
                minHeight: '30px',
                opacity: 0,
                transition: 'all 0.2s',
              }}
          />
        </div>

        <button className="add-slide-btn" onClick={handleAddSlide}>
          <i className="fas fa-plus"></i> Добавить слайд
        </button>
      </div>
  );
};

export default SlidesPanel;