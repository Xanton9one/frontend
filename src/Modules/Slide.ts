type Coordinates = {
  x: number;
  y: number;
};

type Size = {
  width: number;
  height: number;
};

type Rectangle = {
  coordinates: Coordinates;
  size: Size;
};

type Image = {
  id: string;
  body: string; //src
  type: string;
  rectangle: Rectangle;
  angle: number;
};

type Background = {
  id: string;
  body: string; //src
};

type Paragraph = {
  id: string;
  body: string;
  fontSize: number;
  fontFamily: string;
  fontColor: string;
  rectangle: Rectangle;
};

type Slide = {
  id: string;
  background: Background;
  objects: Array<Image | Paragraph>;
  highlightingObjects: Array<string>;
};

export type {
  Slide,
  Coordinates,
  Size,
  Rectangle,
  Image,
  Background,
  Paragraph,
};

export function addObjectToSlide(slide: Slide, object: Image | Paragraph): Slide {
  return {
    ...slide,
    objects: [...slide.objects, object],
  };
}

export function removeObjectFromSlide(slide: Slide, position: number): Slide {
  if (position >= slide.objects.length || position < 0) {
    return slide;
  }
  const reqId = slide.objects[position].id;
  return {
    ...slide,
    objects: slide.objects.filter((obj) => obj.id !== reqId),
    highlightingObjects: slide.highlightingObjects.filter((id) => id !== reqId),
  };
}

export function isImage(object: Image | Paragraph): object is Image {
  return "type" in object && "angle" in object;
}

export function isParagraph(object: Image | Paragraph): object is Paragraph {
  return (
    "fontSize" in object && "fontFamily" in object && "fontColor" in object
  );
}

export function editPosition(
  object: Image | Paragraph,
  newCoord: Coordinates,
): Image | Paragraph {
  return {
    ...object,
    rectangle: {
      ...object.rectangle,
      coordinates: { ...newCoord },
    },
  };
}

export function editDimensions(
  object: Image | Paragraph,
  newSize: Size,
): Image | Paragraph {
  return {
    ...object,
    rectangle: {
      ...object.rectangle,
      size: { ...newSize },
    },
  };
}

export function editParagraph(text: Paragraph, newBody: string): Paragraph {
  return {
    ...text,
    body: newBody,
    rectangle: {
      coordinates: { ...text.rectangle.coordinates },
      size: { ...text.rectangle.size },
    },
  };
}

export function editFontSize(text: Paragraph, newFontSize: number): Paragraph {
  return {
    ...text,
    fontSize: newFontSize,
    rectangle: {
      coordinates: { ...text.rectangle.coordinates },
      size: { ...text.rectangle.size },
    },
  };
}

export function editFontFamily(
  text: Paragraph,
  newFontFamily: string,
): Paragraph {
  return {
    ...text,
    fontFamily: newFontFamily,
    rectangle: {
      coordinates: { ...text.rectangle.coordinates },
      size: { ...text.rectangle.size },
    },
  };
}

export function editFontColor(
  text: Paragraph,
  newFontColor: string,
): Paragraph {
  return {
    ...text,
    fontColor: newFontColor,
    rectangle: {
      coordinates: { ...text.rectangle.coordinates },
      size: { ...text.rectangle.size },
    },
  };
}

export function editSlideBackground(slide: Slide, newBackground: Background): Slide {
  return {
    ...slide,
    background: newBackground,
  };
}
