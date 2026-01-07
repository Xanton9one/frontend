import { type Slide } from "./Slide";

type Selection = {
  slides: string[];
};

type Presentation = {
  id: string;
  name: string;
  slides: Slide[];
  selection: Selection;
  currentSlide: number;
};

export type { Presentation, Selection };

export function renamePresentation(
  presentation: Presentation,
  newName: string,
): Presentation {
  return {
    ...presentation,
    name: newName,
  };
}

export function addSlides(
  presentation: Presentation,
  position: number,
  slides: Slide[],
): Presentation {
  const newPresentation: Presentation = {
    ...presentation,
    slides: [...presentation.slides],
    selection: {
      slides: [...presentation.selection.slides],
    },
  };
  if (position >= 0 && position < newPresentation.slides.length) {
    newPresentation.slides.splice(position, 0, ...slides);
  } else if (position >= presentation.slides.length) {
    newPresentation.slides.splice(presentation.slides.length, 0, ...slides);
  }
  return newPresentation;
}

// export function moveSlide(
//   presentation: Presentation,
//   position: number,
//   newPosition: number,
// ): Presentation {
//   if (
//     position === newPosition ||
//     newPosition < 0 ||
//     position < 0 ||
//     position >= presentation.slides.length
//   )
//     return presentation;
//   const newPresentation: Presentation = {
//     ...presentation,
//     slides: [...presentation.slides],
//     selection: {
//       slides: [...presentation.selection.slides],
//     },
//   };
//   if (newPosition < presentation.slides.length) {
//     newPresentation.slides.splice(
//       newPosition,
//       0,
//       newPresentation.slides[position],
//     );
//   } else {
//     newPresentation.slides.splice(
//       presentation.slides.length,
//       0,
//       newPresentation.slides[position],
//     );
//   }
//   if (newPosition > position) {
//     newPresentation.slides.splice(position, 1);
//   } else if (newPosition < position) {
//     newPresentation.slides.splice(position + 1, 1);
//   }
//   return newPresentation;
// }

export function moveSlide(
    presentation: Presentation,
    position: number,
    newPosition: number,
): Presentation {
  if (
      position === newPosition ||
      newPosition < 0 ||
      position < 0 ||
      position >= presentation.slides.length
  )
    return presentation;

  const newPresentation: Presentation = {
    ...presentation,
    slides: [...presentation.slides],
    selection: {
      slides: [...presentation.selection.slides],
    },
  };

  const [movedSlide] = newPresentation.slides.splice(position, 1);

  if (newPosition >= newPresentation.slides.length) {
    newPresentation.slides.push(movedSlide);
  } else if (newPosition === 0) {
    newPresentation.slides.unshift(movedSlide);
  } else {
    newPresentation.slides.splice(newPosition, 0, movedSlide);
  }

  return newPresentation;
}

export function removeSlide(
  presentation: Presentation,
  slideId: string,
): Presentation {
  const slideIndex = presentation.slides.findIndex((s) => s.id === slideId);
  if (slideIndex === -1) return presentation;
  return {
    ...presentation,
    slides: presentation.slides.filter((s) => s.id !== slideId),
    selection: {
      slides: presentation.selection.slides.filter((id) => id !== slideId),
    },
  };
}
