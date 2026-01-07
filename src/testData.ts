import {
  type Background,
  type Coordinates,
  type Size,
  type Image,
  type Paragraph,
  type Slide,
} from "./Modules/Slide.ts";
import { type Presentation } from "./Modules/Presentation.ts";

export const testBackgrounds = {
  background1: {
    id: "1",
    body: "/assets/default_background.png",
  } as Background,
  background2: { id: "2", body: "/assets/new.jpg" } as Background,
  background3: { id: "3", body: "/assets/pattern.png" } as Background,
  background4: { id: "4", body: "/assets/gradient.jpg" } as Background,
  background5: { id: "5", body: "/logo.png" } as Background,
};

export const testCoordinates = {
  coord1: { x: 50, y: 102 } as Coordinates,
  coord2: { x: 340, y: 67 } as Coordinates,
  coord3: { x: 340, y: 679 } as Coordinates,
  coord4: { x: 100, y: 300 } as Coordinates,
  coord5: { x: 150, y: 302 } as Coordinates,
};

export const testSizes = {
  size1: { width: 200, height: 200 } as Size,
  size2: { width: 200, height: 80 } as Size,
  size3: { width: 60, height: 2 } as Size,
  size4: { width: 300, height: 100 } as Size,
  size5: { width: 250, height: 150 } as Size,
};

export const testSlides: Slide[] = [
  {
    id: "1",
    background: testBackgrounds.background2,
    objects: [
      {
        id: "slide1-paragraph1",
        body: "Тестовый текст для презентации",
        fontSize: 20,
        fontFamily: "Arial",
        fontColor: "#FF5733",
        rectangle: {
          coordinates: testCoordinates.coord4,
          size: testSizes.size4,
        },
      } as Paragraph,
      {
        id: "slide1-image1",
        body: "chart.jpg",
        type: "jpg",
        rectangle: {
          coordinates: { x: 600, y: 200 },
          size: { width: 180, height: 180 },
        },
        angle: 0,
      } as Image,
    ],
    highlightingObjects: [],
  },
  {
    id: "2",
    background: testBackgrounds.background1,
    objects: [
      {
        id: "slide2-image1",
        body: "image1.png",
        type: "png",
        rectangle: {
          coordinates: testCoordinates.coord1,
          size: testSizes.size1,
        },
        angle: 0,
      } as Image,
      {
        id: "slide2-paragraph1",
        body: "Damn",
        fontSize: 15,
        fontFamily: "TimesNewRoman",
        fontColor: "#222222",
        rectangle: {
          coordinates: testCoordinates.coord2,
          size: testSizes.size2,
        },
      } as Paragraph,
    ],
    highlightingObjects: [],
  },
  {
    id: "3",
    background: testBackgrounds.background5,
    objects: [
      {
        id: "slide3-image1",
        body: "diagram.png",
        type: "png",
        rectangle: {
          coordinates: testCoordinates.coord5,
          size: testSizes.size5,
        },
        angle: 0,
      } as Image,
      {
        id: "slide3-paragraph1",
        body: "Damn",
        fontSize: 15,
        fontFamily: "TimesNewRoman",
        fontColor: "#222222",
        rectangle: {
          coordinates: testCoordinates.coord2,
          size: testSizes.size2,
        },
      } as Paragraph,
      {
        id: "slide3-paragraph2",
        body: "Лабораторная работа №2",
        fontSize: 24,
        fontFamily: "Verdana",
        fontColor: "#2980B9",
        rectangle: {
          coordinates: { x: 200, y: 50 },
          size: { width: 400, height: 60 },
        },
      } as Paragraph,
    ],
    highlightingObjects: [],
  },
  {
    id: "4",
    background: testBackgrounds.background3,
    objects: [
      {
        id: "slide4-paragraph1",
        body: "Тестовый текст для презентации",
        fontSize: 20,
        fontFamily: "Arial",
        fontColor: "#FF5733",
        rectangle: {
          coordinates: testCoordinates.coord4,
          size: testSizes.size4,
        },
      } as Paragraph,
    ],
    highlightingObjects: [],
  },
  {
    id: "5",
    background: testBackgrounds.background4,
    objects: [
      {
        id: "slide5-image1",
        body: "image1.png",
        type: "png",
        rectangle: {
          coordinates: testCoordinates.coord1,
          size: testSizes.size1,
        },
        angle: 0,
      } as Image,
      {
        id: "slide5-paragraph1",
        body: "Тестовый текст для презентации",
        fontSize: 20,
        fontFamily: "Arial",
        fontColor: "#FF5733",
        rectangle: {
          coordinates: testCoordinates.coord4,
          size: testSizes.size4,
        },
      } as Paragraph,
      {
        id: "slide5-image2",
        body: "diagram.png",
        type: "png",
        rectangle: {
          coordinates: testCoordinates.coord5,
          size: testSizes.size5,
        },
        angle: 0,
      } as Image,
      {
        id: "slide5-paragraph2",
        body: "Лабораторная работа №2",
        fontSize: 24,
        fontFamily: "Verdana",
        fontColor: "#2980B9",
        rectangle: {
          coordinates: { x: 200, y: 50 },
          size: { width: 400, height: 60 },
        },
      } as Paragraph,
    ],
    highlightingObjects: [],
  },
];

export const initializePresentation = () => {
  return {
    id: "presentation1",
    name: "no-name.pptx",
    slides: testSlides,
    selection: { slides: [] },
    currentSlide: 0,
  } as Presentation;
};
