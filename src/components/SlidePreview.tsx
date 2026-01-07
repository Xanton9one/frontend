import React from "react";
import { type Slide, isImage } from "../Modules/Slide.ts";
import { usePresentation } from "../hooks/usePresentation";

interface SlidePreviewProps {
  slide: Slide;
  index: number;
  isActive: boolean;
  isSelected: boolean;
  onClick: (e: React.MouseEvent) => void;
}

const SlidePreview: React.FC<SlidePreviewProps> = ({
                                                     slide,
                                                     index,
                                                     isActive,
                                                     isSelected,
                                                     onClick,
                                                   }) => {
  const objectColors = ["#3498db", "#2ecc71", "#e74c3c", "#f39c12", "#9b59b6"];

  const SCALE_FACTOR = 0.15;

  const { selectedSlides } = usePresentation();

  return (
      <div
          className={`slide-preview-item ${isActive ? "active" : ""} ${isSelected ? "selected" : ""}`}
          onClick={onClick}
          title={`ID: ${slide.id}, Порядковый номер: ${index + 1}${selectedSlides.length > 1 ? ` (Выбрано: ${selectedSlides.length})` : ''}`}
          data-slide-id={slide.id}
      >
        {isSelected && selectedSlides.length > 1 && (
            <div className="multiple-selection-indicator">
              {selectedSlides.indexOf(slide.id) + 1}
            </div>
        )}
        <div className="slide-preview-header">
          <span className="slide-number">Слайд {index + 1}</span>
          <span className="slide-id">{slide.id}</span>
        </div>

        <div className="slide-preview-canvas">
          <div
              className="preview-background"
              style={{ backgroundImage: `url('${slide.background.body}')` }}
          >
            {slide.objects.slice(0, 4).map((obj, objIndex) => {
              const isObjIsImage = isImage(obj);
              const bgColor = objectColors[objIndex % objectColors.length];

              const scaledLeft = obj.rectangle.coordinates.x * SCALE_FACTOR;
              const scaledTop = obj.rectangle.coordinates.y * SCALE_FACTOR;
              const scaledWidth = obj.rectangle.size.width * SCALE_FACTOR;
              const scaledHeight = obj.rectangle.size.height * SCALE_FACTOR;

              return (
                  <div
                      key={`${slide.id}-${obj.id}`}
                      className={`preview-object ${isObjIsImage ? "image" : "text"}`}
                      style={{
                        left: `${scaledLeft}px`,
                        top: `${scaledTop}px`,
                        width: `${scaledWidth}px`,
                        height: `${scaledHeight}px`,
                        backgroundColor: bgColor,
                        opacity: 0.7,
                      }}
                      title={
                        isObjIsImage
                            ? `Изображение: ${obj.body}`
                            : `Текст: ${obj.body.substring(0, 20)}...`
                      }
                  >
                    {isObjIsImage ? "IMG" : "TXT"}
                  </div>
              );
            })}
          </div>
        </div>

        <div className="slide-preview-footer">
        <span className="objects-count">
          <i className="fas fa-shapes"></i> {slide.objects.length}
        </span>
          <span
              className={`status-indicator ${slide.objects.length > 0 ? "has-objects" : "empty"}`}
          >
          {slide.objects.length > 0 ? "Заполнен" : "Пустой"}
        </span>
        </div>
      </div>
  );
};

export default SlidePreview;