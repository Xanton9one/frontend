import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import {
  type Slide,
  type Image,
  type Paragraph,
  type Background,
  type Coordinates,
  type Size,
  addObjectToSlide,
  removeObjectFromSlide,
  editPosition,
  editDimensions,
  editSlideBackground,
} from "../Modules/Slide";

import {
  type Presentation,
  renamePresentation as renamePresentationFunc,
  addSlides,
  moveSlide as moveSlideFunc,
  removeSlide as removeSlideFunc,
} from "../Modules/Presentation";

interface ConsoleEntry {
  id: string;
  timestamp: string;
  message: string;
  type: "event" | "info" | "warning" | "error";
}

interface PresentationState {
  presentation: Presentation;
  selectedObjectId: string | null;
  selectedSlideObjects: string[];
  consoleEntries: ConsoleEntry[];
  nextConsoleId: number;
  isDraggingObject: boolean;
  isResizingObject: boolean;
  isDraggingSlide: boolean;
  selectedSlides: string[];
  idCounter: number;
}

const initialState: PresentationState = {
  presentation: {
    id: "presentation1",
    name: "no-name.pptx",
    slides: [],
    selection: { slides: [] },
    currentSlide: 0,
  },
  selectedObjectId: null,
  selectedSlideObjects: [],
  consoleEntries: [],
  nextConsoleId: 1,
  isDraggingObject: false,
  isResizingObject: false,
  isDraggingSlide: false,
  selectedSlides: [],
  idCounter: 1,
};

const presentationSlice = createSlice({
  name: "presentation",
  initialState,
  reducers: {
    initializePresentation: (state, action: PayloadAction<Presentation>) => {
      state.presentation = action.payload;
      addConsoleEntryInternal(
          state,
          "Презентация инициализирована",
          "event",
      );
    },

    renamePresentation: (state, action: PayloadAction<string>) => {
      state.presentation = renamePresentationFunc(state.presentation, action.payload);
      addConsoleEntryInternal(
          state,
          `Название презентации изменено на: "${action.payload}"`,
          "event",
      );
    },

    addSlide: (
        state,
        action: PayloadAction<{ slide?: Slide; position?: number }>,
    ) => {
      const { slide, position = state.presentation.slides.length } =
          action.payload;
      const newSlide: Slide = slide || {
        id: `slide-${state.idCounter}`,
        background: { id: "default", body: "/assets/default_background.png" },
        objects: [],
        highlightingObjects: [],
      };
      state.idCounter = state.idCounter + 1;

      state.presentation = addSlides(state.presentation, position, [newSlide]);

      addConsoleEntryInternal(
          state,
          `Добавлен новый слайд: ID=${newSlide.id}`,
          "event",
      );
    },

    removeSlide: (state, action: PayloadAction<string>) => {
      const slideId = action.payload;
      const slideIndex = state.presentation.slides.findIndex(
          (s) => s.id === slideId,
      );

      if (slideIndex !== -1) {
        state.presentation = removeSlideFunc(state.presentation, slideId);

        if (
            state.presentation.currentSlide >= state.presentation.slides.length
        ) {
          state.presentation.currentSlide = Math.max(
              0,
              state.presentation.slides.length - 1,
          );
        }

        addConsoleEntryInternal(state, `Удален слайд: ID=${slideId}`, "event");
      }
    },

    moveSlide: (
        state,
        action: PayloadAction<{ slideId: string; newPosition: number }>,
    ) => {
      const { slideId, newPosition } = action.payload;
      const currentIndex = state.presentation.slides.findIndex(
          (s) => s.id === slideId,
      );

      if (currentIndex !== -1) {
        const adjustedNewPosition = Math.max(0, Math.min(
            newPosition,
            state.presentation.slides.length - 1
        ));

        state.presentation = moveSlideFunc(
            state.presentation,
            currentIndex,
            adjustedNewPosition,
        );

        addConsoleEntryInternal(
            state,
            `Слайд перемещен с позиции ${currentIndex + 1} на позицию ${adjustedNewPosition + 1}`,
            "event",
        );
      }
    },

    moveMultipleSlides: (
        state,
        action: PayloadAction<{ slideIds: string[]; newPosition: number }>
    ) => {
      const { slideIds, newPosition } = action.payload;

      if (slideIds.length === 0) return;

      const selectedSlides = state.presentation.slides.filter(slide =>
          slideIds.includes(slide.id)
      );

      const remainingSlides = state.presentation.slides.filter(slide =>
          !slideIds.includes(slide.id)
      );

      const adjustedPosition = Math.max(0, Math.min(newPosition, remainingSlides.length));

      state.presentation.slides = [
        ...remainingSlides.slice(0, adjustedPosition),
        ...selectedSlides,
        ...remainingSlides.slice(adjustedPosition)
      ];

      const currentSlideId = state.presentation.slides[state.presentation.currentSlide]?.id;
      if (currentSlideId && slideIds.includes(currentSlideId)) {
        state.presentation.currentSlide = adjustedPosition + slideIds.indexOf(currentSlideId);
      }

      addConsoleEntryInternal(
          state,
          `Перемещено ${selectedSlides.length} слайдов на позицию ${adjustedPosition + 1}`,
          "event"
      );
    },

    selectSlide: (state, action: PayloadAction<number>) => {
      if (
          action.payload >= 0 &&
          action.payload < state.presentation.slides.length
      ) {
        state.presentation.currentSlide = action.payload;
        state.selectedObjectId = null;
        state.selectedSlideObjects = [];

        const slide = state.presentation.slides[action.payload];
        addConsoleEntryInternal(
            state,
            `Выбран слайд: ID=${slide.id}, Порядковый номер=${action.payload + 1}`,
            "info",
        );
      }
    },

    addObject: (
        state,
        action: PayloadAction<{ object: Image | Paragraph; slideIndex?: number }>,
    ) => {
      const slideIndex =
          action.payload.slideIndex ?? state.presentation.currentSlide;
      if (slideIndex >= 0 && slideIndex < state.presentation.slides.length) {
        const slide = state.presentation.slides[slideIndex];
        state.presentation.slides[slideIndex] = addObjectToSlide(
            slide,
            action.payload.object,
        );

        addConsoleEntryInternal(
            state,
            `Добавлен объект: ID=${action.payload.object.id}, Тип=${"type" in action.payload.object ? "Изображение" : "Текст"}`,
            "event",
        );
      }
    },

    removeObject: (
        state,
        action: PayloadAction<{ objectId: string; slideIndex?: number }>,
    ) => {
      const slideIndex =
          action.payload.slideIndex ?? state.presentation.currentSlide;
      if (slideIndex >= 0 && slideIndex < state.presentation.slides.length) {
        const slide = state.presentation.slides[slideIndex];
        const objectIndex = slide.objects.findIndex(
            (obj) => obj.id === action.payload.objectId,
        );

        if (objectIndex !== -1) {
          state.presentation.slides[slideIndex] = removeObjectFromSlide(
              slide,
              objectIndex,
          );

          if (state.selectedObjectId === action.payload.objectId) {
            state.selectedObjectId = null;
          }

          addConsoleEntryInternal(
              state,
              `Удален объект: ID=${action.payload.objectId}`,
              "info",
          );
        }
      }
    },

    updateObjectPosition: (
        state,
        action: PayloadAction<{
          objectId: string;
          coordinates: Coordinates;
          slideIndex?: number;
        }>,
    ) => {
      const slideIndex =
          action.payload.slideIndex ?? state.presentation.currentSlide;
      if (slideIndex >= 0 && slideIndex < state.presentation.slides.length) {
        const slide = state.presentation.slides[slideIndex];
        const object = slide.objects.find(
            (obj) => obj.id === action.payload.objectId,
        );

        if (object) {
          const updatedObject = editPosition(object, action.payload.coordinates);
          const objectIndex = slide.objects.findIndex(
              (obj) => obj.id === action.payload.objectId,
          );
          if (objectIndex !== -1) {
            state.presentation.slides[slideIndex].objects[objectIndex] =
                updatedObject;
          }
        }
      }
    },

    updateObjectSize: (
        state,
        action: PayloadAction<{
          objectId: string;
          size: Size;
          slideIndex?: number;
        }>,
    ) => {
      const slideIndex =
          action.payload.slideIndex ?? state.presentation.currentSlide;
      if (slideIndex >= 0 && slideIndex < state.presentation.slides.length) {
        const slide = state.presentation.slides[slideIndex];
        const object = slide.objects.find(
            (obj) => obj.id === action.payload.objectId,
        );

        if (object) {
          const updatedObject = editDimensions(object, action.payload.size);
          const objectIndex = slide.objects.findIndex(
              (obj) => obj.id === action.payload.objectId,
          );
          if (objectIndex !== -1) {
            state.presentation.slides[slideIndex].objects[objectIndex] =
                updatedObject;
          }
        }
      }
    },

    updateBackground: (
        state,
        action: PayloadAction<{ background: Background; slideIndex?: number }>,
    ) => {
      const slideIndex =
          action.payload.slideIndex ?? state.presentation.currentSlide;
      if (slideIndex >= 0 && slideIndex < state.presentation.slides.length) {
        const slide = state.presentation.slides[slideIndex];
        state.presentation.slides[slideIndex] = editSlideBackground(
            slide,
            action.payload.background,
        );

        addConsoleEntryInternal(
            state,
            `Фон слайда ${slideIndex + 1} изменен`,
            "event",
        );
      }
    },

    selectObject: (
        state,
        action: PayloadAction<{
          objectId: string | null;
          addToSelection?: boolean;
        }>,
    ) => {
      const { objectId, addToSelection = false } = action.payload;

      if (!addToSelection) {
        state.selectedObjectId = objectId;
        state.selectedSlideObjects = objectId ? [objectId] : [];
      } else {
        if (objectId && !state.selectedSlideObjects.includes(objectId)) {
          state.selectedSlideObjects.push(objectId);
        }
        state.selectedObjectId = objectId;
      }

      if (objectId) {
        const slide =
            state.presentation.slides[state.presentation.currentSlide];
        const object = slide.objects.find((obj) => obj.id === objectId);
        if (object) {
          const bgColor =
              "type" in object
                  ? "#3498db"
                  : "fontColor" in object
                      ? object.fontColor
                      : "#ffffff";
          addConsoleEntryInternal(
              state,
              `Выбран объект: ID=${objectId}, Тип=${"type" in object ? "Изображение" : "Текст"}, Цвет фона=${bgColor}`,
              "info",
          );
        }
      } else {
        addConsoleEntryInternal(state, "Выделение с объектов снято", "info");
      }
    },

    addConsoleEntry: (
        state,
        action: PayloadAction<{
          message: string;
          type: "event" | "info" | "warning" | "error";
        }>,
    ) => {
      addConsoleEntryInternal(
          state,
          action.payload.message,
          action.payload.type,
      );
    },

    clearConsole: (state) => {
      state.consoleEntries = [];
    },

    setIsDraggingObject: (state, action: PayloadAction<boolean>) => {
      state.isDraggingObject = action.payload;
    },

    setIsResizingObject: (state, action: PayloadAction<boolean>) => {
      state.isResizingObject = action.payload;
    },

    setIsDraggingSlide: (state, action: PayloadAction<boolean>) => {
      state.isDraggingSlide = action.payload;
    },

    selectSlideForMultiSelect: (state, action: PayloadAction<string>) => {
      const slideId = action.payload;
      if (state.selectedSlides.includes(slideId)) {
        state.selectedSlides = state.selectedSlides.filter(
            (id) => id !== slideId,
        );
      } else {
        state.selectedSlides.push(slideId);
      }
    },

    clearSelectedSlides: (state) => {
      state.selectedSlides = [];
    },
  },
});

function addConsoleEntryInternal(
    state: PresentationState,
    message: string,
    type: "event" | "info" | "warning" | "error" = "info",
) {
  const newEntry = {
    id: `${state.nextConsoleId}`,
    timestamp: new Date().toLocaleTimeString(),
    message,
    type,
  };

  state.consoleEntries = [newEntry, ...state.consoleEntries].slice(0, 50);
  state.nextConsoleId += 1;
}

export const {
  initializePresentation,
  renamePresentation,
  addSlide,
  removeSlide,
  moveSlide,
  moveMultipleSlides,
  selectSlide,
  addObject,
  removeObject,
  updateObjectPosition,
  updateObjectSize,
  updateBackground,
  selectObject,
  addConsoleEntry,
  clearConsole,
  setIsDraggingObject,
  setIsResizingObject,
  setIsDraggingSlide,
  selectSlideForMultiSelect,
  clearSelectedSlides,
} = presentationSlice.actions;

export default presentationSlice.reducer;