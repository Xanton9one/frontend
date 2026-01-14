import React, {useRef, useState} from "react";
import SlidePreview from "./SlidePreview";
import { usePresentation } from "../hooks/usePresentation";
import { useSlideDragAndDrop } from "../hooks/useSlideDragAndDrop";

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

  const slidesListRef = useRef<HTMLDivElement>(null);

  const {
    startSlideDrag,
    handleSlideDragOver,
    handleSlideDrop,
    endSlideDrag,
    handleSlideDragLeave,
    draggedSlideId,
    dragOverIndex
  } = useSlideDragAndDrop({
    selectedSlides,
    slides,
    moveSlide,
    moveMultipleSlides,
    setIsDraggingSlide,
    addConsoleEntry
  });

  const [, setIsDragOverIndex] = useState(dragOverIndex);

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
                    onDragStart={(e) => startSlideDrag(e, slide.id, index)}
                    onDragOver={(e) => handleSlideDragOver(e, index)}
                    onDrop={(e) => handleSlideDrop(e, index)}
                    onDragLeave={handleSlideDragLeave}
                    onDragEnd={endSlideDrag}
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
                  setIsDragOverIndex(slides.length);
                }
              }}
              onDragLeave={() => {}}
              onDrop={(e) => handleSlideDrop(e, slides.length)}
              onDragEnd={endSlideDrag}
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