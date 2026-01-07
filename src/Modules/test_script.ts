// import {type Slide, type Coordinates, type Size, type Rectangle, type Image, type Background, type Paragraph} from "./Slide";
// import {type Presentation, type Selection} from "./Presentation";
// import {addObject, removeObject, isImage, isParagraph, editPosition, editDimensions} from "./Slide";
// import {editParagraph, editFontSize, editFontFamily, editFontColor, editBackground} from "./Slide";
// import {renamePresentation, addSlides, moveSlide} from "./Presentation";
//
// let background1: Background = {
//   id: "1",
//   body: "/assets/default_background.png"
// }
//
// let background2: Background = {
//   id: "2",
//   body: "/assets/new.jpg"
// }
//
// let background5: Background = {
//   id: "5",
//   body: "/logo.png"
// }
//
// let slide1: Slide = {
//   id: "1",
//   background: background1,
//   objects: [],
//   highlightingObjects: []
// };
//
// let coordinates1: Coordinates = {
//   x: 50,
//   y: 102
// }
//
// let size1: Size = {
//   width: 200,
//   height: 200
// }
//
// let rectangle1: Rectangle = {
//   coordinates: coordinates1,
//   size: size1
// }
//
// let coordinates2: Coordinates = {
//   x: 340,
//   y: 67
// }
//
// let size2: Size = {
//   width: 200,
//   height: 80
// }
//
// let rectangle2: Rectangle = {
//   coordinates: coordinates2,
//   size: size2
// }
//
// let coordinates3: Coordinates = {
//   x: 340,
//   y: 679
// }
//
// let size3: Size = {
//   width: 60,
//   height: 2
// }
//
// let rectangle3: Rectangle = {
//   coordinates: coordinates3,
//   size: size3
// }
//
// let image1: Image | Paragraph = {
//   id: "1",
//   body: "image1.png",
//   type: "png",
//   rectangle: rectangle1,
//   angle: 0
// }
//
// let paragraph1: Image | Paragraph = {
//   id: "1",
//   body: "Damn",
//   fontSize: 15,
//   fontFamily: "TimesNewRoman",
//   fontColor: "#222222",
//   rectangle: rectangle2
// }
//
//
//
// // TEST 1
//
// // let newSlide1 = addObject(slide1, image1);
// // console.log(slide1);
// // console.log(newSlide1);
// // newSlide1 = removeObject(newSlide1, 0);
// // console.log(slide1);
// // console.log(newSlide1);
//
// // slide1.highlightingObjects.push("1", "2");
// // let newSlide1 = addObject(slide1, image1);
// // console.log(slide1);
// // console.log(newSlide1);
// // newSlide1 = removeObject(newSlide1, 1);
// // console.log(slide1);
// // console.log(newSlide1);
//
// // let newSlide1 = addObject(slide1, image1);
// // let newSlide2 = addObject(newSlide1, paragraph1)
// // newSlide2 = addObject(newSlide2, image1)
// // console.log(slide1);
// // console.log(newSlide1);
// // console.log(newSlide2);
// // newSlide2 = removeObject(newSlide2, 1);
// // newSlide2 = removeObject(newSlide2, 0);
// // console.log(slide1);
// // console.log(newSlide1);
// // console.log(newSlide2);
//
// // TEST 2
//
// // let newImage1: Image = editPosition(image1, coordinates2);
// // console.log(image1);
// // console.log(newImage1);
//
// // let newParagraph1: Paragraph = editDimensions(paragraph1, size1);
// // console.log(paragraph1);
// // console.log(newParagraph1);
//
// // TEST 3
//
// // let newParagraph1: Paragraph = editParagraph(paragraph1, "");
// // console.log(paragraph1);
// // console.log(newParagraph1);
// // newParagraph1 = editParagraph(newParagraph1, "ye");
// // console.log(paragraph1);
// // console.log(newParagraph1);
//
// // let newParagraph1: Paragraph = editFontSize(paragraph1, 34);
// // console.log(paragraph1);
// // console.log(newParagraph1);
// // paragraph1 = editFontSize(paragraph1, 33);
// // newParagraph1 = editFontSize(newParagraph1, 42);
// // console.log(paragraph1);
// // console.log(newParagraph1);
//
// // let newParagraph1: Paragraph = editFontFamily(paragraph1, "Sans serif");
// // console.log(paragraph1);
// // console.log(newParagraph1);
// // paragraph1 = editFontFamily(paragraph1, "Sans-serif");
// // paragraph1 = editDimensions(paragraph1, size3);
// // console.log(paragraph1);
// // console.log(newParagraph1);
//
// // let newParagraph1: Paragraph = editFontColor(paragraph1, "red");
// // console.log(paragraph1);
// // console.log(newParagraph1);
// // paragraph1 = editFontFamily(paragraph1, "Sans-serif");
// // paragraph1 = editPosition(paragraph1, coordinates3);
// // console.log(paragraph1);
// // console.log(newParagraph1);
//
// // TEST 4
//
// // let newSlide1 = editBackground(slide1, background2);
// // console.log(slide1);
// // console.log(newSlide1);
// // newSlide1 = addObject(newSlide1, image1);
// // newSlide1 = editBackground(newSlide1, background5);
// // console.log(slide1);
// // console.log(newSlide1);
// // image1 = editDimensions(image1, size3);
// // console.log(newSlide1.objects[0]);
// // console.log(image1);
//
// let selection1: Selection = {
//   slides: []
// }
//
// let presentation1: Presentation = {
//   id: "2",
//   name: "no-name.pptx",
//   slides: [],
//   selection: selection1,
//   currentSlide: 0
// }
//
// // TEST 5
//
// // let newSlide1 = addObject(slide1, image1);
// // let newSlide2 = addObject(newSlide1, paragraph1)
// // newSlide2 = addObject(newSlide2, image1)
// // console.log(slide1);
// // console.log(newSlide1);
// // console.log(newSlide2);
// //
// // let presentation2 = renamePresentation(presentation1, "newName.pdf");
// // presentation2 = addSlides(presentation2, 0, [newSlide2]);
// // presentation2 = addSlides(presentation2, 0, [newSlide1]);
// // console.log(presentation1);
// // console.log(presentation2);
// // presentation2 = addSlides(presentation2, 0, [newSlide1]);
// // presentation2 = addSlides(presentation2, 2, [newSlide2]);
// // console.log(presentation1);
// // console.log(presentation2);
// // presentation2 = moveSlide(presentation2, 2, 3);
// // image1 = editPosition(image1, coordinates3);
// // console.log(image1);
// // console.log(presentation2.slides[2].objects[0]);
// // console.log(presentation2.slides[3].objects[2]);
