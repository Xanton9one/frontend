import { configureStore } from "@reduxjs/toolkit";
import presentationReducer from "./presentationSlice";
import { initializePresentation } from "../testData";

const initialPresentation = initializePresentation();

export const store = configureStore({
  reducer: {
    presentation: presentationReducer,
  },
  preloadedState: {
    presentation: {
      presentation: initialPresentation,
      selectedObjectId: null,
      selectedSlideObjects: [],
      consoleEntries: [],
      nextConsoleId: 1,
      isDraggingObject: false,
      isResizingObject: false,
      isDraggingSlide: false,
      selectedSlides: [],
      contextMenu: {
        isOpen: false,
        x: 0,
        y: 0,
        type: null,
      },
      idCounter: initialPresentation.slides.length + 1,
    }
  }
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
