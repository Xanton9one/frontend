import React from "react";
import { type Image, type Paragraph, isImage } from "../Modules/Slide.ts";

type CanvasObjectProps = {
  object: Image | Paragraph;
  isSelected: boolean;
  isMultiSelected: boolean;
  onClick: (e: React.MouseEvent) => void;
  onMouseDown: (e: React.MouseEvent) => void;
};

const CanvasObject: React.FC<CanvasObjectProps> = ({
                                                     object,
                                                     isSelected,
                                                     isMultiSelected,
                                                     onClick,
                                                     onMouseDown,
                                                   }) => {
  const isObjIsImage = isImage(object);

  const style: React.CSSProperties = {
    position: "absolute",
    left: `${object.rectangle.coordinates.x}px`,
    top: `${object.rectangle.coordinates.y}px`,
    width: `${object.rectangle.size.width}px`,
    height: `${object.rectangle.size.height}px`,
    border: isSelected ? "3px solid #e74c3c" : isMultiSelected ? "3px solid #3498db" : "2px dashed #3498db",
    boxShadow: isSelected ? "0 0 15px rgba(231, 76, 60, 0.5)" :
        isMultiSelected ? "0 0 15px rgba(52, 152, 219, 0.5)" : "none",
    cursor: "move",
    backgroundColor: isObjIsImage
        ? "rgba(52, 152, 219, 0.15)"
        : "rgba(46, 204, 113, 0.15)",
    zIndex: isSelected || isMultiSelected ? 100 : 1,
    userSelect: "none",
  };

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onClick(e);
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    e.stopPropagation();
    onMouseDown(e);
  };

  const resizeHandles = [
    { corner: 'nw', left: 0, top: 0 },
    { corner: 'n', left: '50%', top: 0 },
    { corner: 'ne', left: '100%', top: 0 },
    { corner: 'e', left: '100%', top: '50%' },
    { corner: 'se', left: '100%', top: '100%' },
    { corner: 's', left: '50%', top: '100%' },
    { corner: 'sw', left: 0, top: '100%' },
    { corner: 'w', left: 0, top: '50%' },
  ];

  return (
      <div
          className={`canvas-object ${isObjIsImage ? "image-object" : "text-object"}`}
          style={style}
          onClick={handleClick}
          onMouseDown={handleMouseDown}
          title={`ID: ${object.id} (${isObjIsImage ? "Изображение" : "Текст"})`}
      >
        {isSelected && resizeHandles.map((handle) => (
            <div
                key={handle.corner}
                className="resize-handle"
                data-corner={handle.corner}
                style={{
                  position: 'absolute',
                  left: handle.left,
                  top: handle.top,
                  transform: 'translate(-50%, -50%)',
                  width: '10px',
                  height: '10px',
                  backgroundColor: '#e74c3c',
                  border: '2px solid white',
                  borderRadius: '50%',
                  cursor: `${handle.corner}-resize`,
                  zIndex: 101,
                }}
            />
        ))}

        {isObjIsImage ? (
            <div className="image-content">
              <div className="image-icon">
                <i className="fas fa-image fa-2x"></i>
              </div>
              <div className="image-info">
                <div className="image-name">{object.body}</div>
                <div className="image-type">{object.type.toUpperCase()}</div>
              </div>
              <div className="object-id">{object.id}</div>
            </div>
        ) : (
            <div
                className="text-content"
                style={{
                  fontFamily: object.fontFamily,
                  fontSize: `${object.fontSize}px`,
                  color: object.fontColor,
                  padding: "10px",
                  height: "100%",
                  overflow: "hidden",
                }}
            >
              <div className="text-preview">{object.body}</div>
              <div className="text-info">
                <div className="font-info">
                  {object.fontFamily} • {object.fontSize}px
                </div>
                <div
                    className="color-sample"
                    style={{ backgroundColor: object.fontColor }}
                    title={`Цвет: ${object.fontColor}`}
                ></div>
              </div>
              <div className="object-id">{object.id}</div>
            </div>
        )}
      </div>
  );
};

export default CanvasObject;