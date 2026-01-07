import React from "react";
import { usePresentation } from "../hooks/usePresentation";
import { type Image, type Paragraph } from "../Modules/Slide";
import BackgroundPicker from "./BackgroundPicker";

const Toolbar: React.FC = () => {
  const {
    currentSlide,
    selectedObjectId,
    selectedSlideObjects,
    addObject,
    removeObject,
    addSlide,
    removeSlide,
    updateBackground,
    addConsoleEntry,
    presentation,
    slides,
    currentSlideIndex,
    selectSlide,
  } = usePresentation();

  const handleToolClick = (toolName: string) => {
    addConsoleEntry(`Выполнено действие: ${toolName}`, "event");

    const newText: Paragraph = {
      id: `text-${Date.now()}`,
      body: "Новый текст",
      fontSize: 16,
      fontFamily: "Arial",
      fontColor: "black",
      rectangle: {
        coordinates: { x: 100, y: 100 },
        size: { width: 200, height: 100 },
      },
    };
    const newImage: Image = {
      id: `image-${Date.now()}`,
      body: "default-image.png",
      type: "png",
      rectangle: {
        coordinates: { x: 200, y: 200 },
        size: { width: 150, height: 150 },
      },
      angle: 0,
    };
    const newShape: Image = {
      id: `shape-${Date.now()}`,
      body: "rectangle",
      type: "shape",
      rectangle: {
        coordinates: { x: 300, y: 300 },
        size: { width: 100, height: 100 },
      },
      angle: 0,
    };

    switch (toolName) {
      case "Текст":
        addObject(newText);
        break;

      case "Изображение":
        addObject(newImage);
        break;

      case "Фигура":
        addObject(newShape);
        break;

      case "Удалить объект":
        if (selectedSlideObjects.length > 0) {
          selectedSlideObjects.forEach(objectId => {
            removeObject(objectId);
          });
        } else if (selectedObjectId) {
          removeObject(selectedObjectId);
        }
        break;

      case "Дублировать":
        if (selectedObjectId && currentSlide) {
          const object = currentSlide.objects.find(obj => obj.id === selectedObjectId);
          if (object) {
            const duplicatedObject = { ...object, id: `${object.id}-copy-${Date.now()}` };
            addObject(duplicatedObject);
          }
        }
        break;

      case "Добавить слайд":
        addSlide(slides.length);
        break;

      case "Удалить слайд":
        if (presentation.slides.length > 1) {
          const currentSlideId = slides[currentSlideIndex]?.id;
          if (currentSlideId) {
            removeSlide(currentSlideId);

            const newIndex = Math.max(0, currentSlideIndex - 1);
            if (newIndex < slides.length - 1) {
              selectSlide(newIndex);
            }
          }
        }
        break;

      default:
        break;
    }
  };

  const handleRandomBackground = () => {
    if (!currentSlide) return;

    const backgrounds = [
      { id: 'bg1', body: '/assets/default_background.png' },
      { id: 'bg2', body: '/assets/new.jpg' },
      { id: 'bg3', body: '/assets/pattern.png' },
      { id: 'bg4', body: '/assets/gradient.jpg' },
      { id: 'bg5', body: '/logo.png' },
    ];
    const randomBg = backgrounds[Math.floor(Math.random() * backgrounds.length)];
    updateBackground(randomBg);
  };

  const toolGroups = [
    {
      name: "Добавление",
      tools: [
        {
          id: "add-text",
          icon: "fas fa-font",
          label: "Текст",
          color: "#2ecc71",
          disabled: !currentSlide,
        },
        {
          id: "add-image",
          icon: "fas fa-image",
          label: "Изображение",
          color: "#3498db",
          disabled: !currentSlide,
        },
        {
          id: "add-shape",
          icon: "fas fa-square",
          label: "Фигура",
          color: "#9b59b6",
          disabled: !currentSlide,
        },
      ],
    },
    {
      name: "Действия",
      tools: [
        {
          id: "delete-object",
          icon: "fas fa-trash",
          label: "Удалить объект",
          color: "#e74c3c",
          disabled: (!selectedObjectId && selectedSlideObjects.length === 0) || !currentSlide,
        },
        {
          id: "duplicate",
          icon: "fas fa-copy",
          label: "Дублировать",
          disabled: !selectedObjectId || !currentSlide,
        },
        {
          id: "random-bg",
          icon: "fas fa-random",
          label: "Случайный фон",
          color: "#f39c12",
          disabled: !currentSlide,
        },
      ],
    },
    {
      name: "Слайды",
      tools: [
        {
          id: "add-slide",
          icon: "fas fa-plus",
          label: "Добавить слайд",
          color: "#2ecc71",
          disabled: false,
        },
        {
          id: "delete-slide",
          icon: "fas fa-minus",
          label: "Удалить слайд",
          color: "#e74c3c",
          disabled: presentation.slides.length <= 1,
        },
        {
          id: "duplicate-slide",
          icon: "fas fa-clone",
          label: "Дублировать слайд",
          disabled: !currentSlide,
        },
      ],
    },
  ];

  return (
      <div className="toolbar">
        {toolGroups.map((group, groupIndex) => (
            <div key={groupIndex} className="toolbar-group">
              <div className="group-name">{group.name}</div>
              <div className="group-tools">
                {group.tools.map((tool) => (
                    <button
                        key={tool.id}
                        className={`tool-btn ${tool.disabled ? "disabled" : ""}`}
                        onClick={() => {
                          if (!tool.disabled) {
                            if (tool.label === "Случайный фон") {
                              handleRandomBackground();
                            } else {
                              handleToolClick(tool.label);
                            }
                          }
                        }}
                        disabled={tool.disabled}
                        style={tool.color ? { borderLeftColor: tool.color } : undefined}
                        title={tool.label}
                    >
                      <i className={tool.icon}></i>
                      <span className="tool-label">{tool.label}</span>
                    </button>
                ))}
              </div>
            </div>
        ))}

        <div className="toolbar-group">
          <div className="group-name">Фон слайда</div>
          <div className="group-tools">
            <BackgroundPicker />
          </div>
        </div>
      </div>
  );
};

export default Toolbar;