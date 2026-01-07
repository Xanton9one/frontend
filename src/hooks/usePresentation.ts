import React from "react";
import { useSelector, useDispatch } from 'react-redux';
import { type RootState, type AppDispatch } from '../store/store';
import { type Slide, type Image, type Paragraph, type Background, type Coordinates, type Size } from '../Modules/Slide';
import * as actions from '../store/presentationSlice';
import {initializePresentation} from '../testData.ts'

export const usePresentation = () => {
  const dispatch = useDispatch<AppDispatch>();

  const presentation = useSelector((state: RootState) => state.presentation.presentation);
  const selectedObjectId = useSelector((state: RootState) => state.presentation.selectedObjectId);
  const selectedSlideObjects = useSelector((state: RootState) => state.presentation.selectedSlideObjects);
  const consoleEntries = useSelector((state: RootState) => state.presentation.consoleEntries);
  const isDraggingObject = useSelector((state: RootState) => state.presentation.isDraggingObject);
  const isResizingObject = useSelector((state: RootState) => state.presentation.isResizingObject);
  const selectedSlides = useSelector((state: RootState) => state.presentation.selectedSlides);

  const slides = presentation.slides;
  const currentSlideIndex = presentation.currentSlide;
  const currentSlide = slides[currentSlideIndex];

  React.useEffect(() => {
    if (slides.length === 0) {
      const initialPresentation = initializePresentation();
      dispatch({
        type: 'presentation/initialize',
        payload: initialPresentation
      });
    }
  }, [dispatch, slides.length]);

  return {
    presentation,
    slides,
    currentSlideIndex,
    currentSlide,
    selectedSlides,
    selectedObjectId,
    selectedSlideObjects,
    consoleEntries,
    isDraggingObject,
    isResizingObject,

    renamePresentation: (newName: string) => dispatch(actions.renamePresentation(newName)),

    addSlide: (position?: number, slide?: Slide) =>
        dispatch(actions.addSlide({ slide, position })),

    removeSlide: (slideId: string) => dispatch(actions.removeSlide(slideId)),

    moveSlide: (slideId: string, newPosition: number) =>
        dispatch(actions.moveSlide({ slideId, newPosition })),

    moveMultipleSlides: (slideIds: string[], newPosition: number) =>
        dispatch(actions.moveMultipleSlides({ slideIds, newPosition })),

    selectSlide: (index: number) => dispatch(actions.selectSlide(index)),

    addObject: (object: Image | Paragraph, slideIndex?: number) =>
        dispatch(actions.addObject({ object, slideIndex })),

    removeObject: (objectId: string, slideIndex?: number) =>
        dispatch(actions.removeObject({ objectId, slideIndex })),

    updateObjectPosition: (objectId: string, coordinates: Coordinates, slideIndex?: number) =>
        dispatch(actions.updateObjectPosition({ objectId, coordinates, slideIndex })),

    updateObjectSize: (objectId: string, size: Size, slideIndex?: number) =>
        dispatch(actions.updateObjectSize({ objectId, size, slideIndex })),

    updateBackground: (background: Background, slideIndex?: number) =>
        dispatch(actions.updateBackground({ background, slideIndex })),

    selectObject: (objectId: string | null, addToSelection?: boolean) =>
        dispatch(actions.selectObject({ objectId, addToSelection })),

    addConsoleEntry: (message: string, type: 'event' | 'info' | 'warning' | 'error' = 'info') =>
        dispatch(actions.addConsoleEntry({ message, type })),

    clearConsole: () => dispatch(actions.clearConsole()),

    setIsDraggingObject: (isDragging: boolean) => dispatch(actions.setIsDraggingObject(isDragging)),

    setIsResizingObject: (isResizing: boolean) => dispatch(actions.setIsResizingObject(isResizing)),

    selectSlideForMultiSelect: (slideId: string) => dispatch(actions.selectSlideForMultiSelect(slideId)),

    clearSelectedSlides: () => dispatch(actions.clearSelectedSlides()),

    setIsDraggingSlide: (isDragging: boolean) => dispatch(actions.setIsDraggingSlide(isDragging)),
  };
};