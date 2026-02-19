// import * as handpose from '@tensorflow-models/handpose';

// export const drawHand = (predictions: handpose.AnnotatedPrediction[], ctx: CanvasRenderingContext2D) => {
//   if (predictions.length > 0) {
//     predictions.forEach((prediction) => {
//       const landmarks = prediction.landmarks;

//       // Draw connections
//       if (prediction.annotations) {
//         // Draw palm
//         drawConnectors(ctx, prediction.annotations.palmBase, 0.5);

//         // Draw thumb
//         drawConnectors(ctx, prediction.annotations.thumb, 1);

//         // Draw index finger
//         drawConnectors(ctx, prediction.annotations.indexFinger, 1);

//         // Draw middle finger
//         drawConnectors(ctx, prediction.annotations.middleFinger, 1);

//         // Draw ring finger
//         drawConnectors(ctx, prediction.annotations.ringFinger, 1);

//         // Draw pinky
//         drawConnectors(ctx, prediction.annotations.pinky, 1);
//       }

//       // Draw landmarks
//       for (let i = 0; i < landmarks.length; i++) {
//         // Get x and y coordinates
//         const x = landmarks[i][0];
//         const y = landmarks[i][1];

//         // Start drawing
//         ctx.beginPath();
//         ctx.arc(x, y, 3, 0, 2 * Math.PI);

//         // Set line and fill color
//         ctx.fillStyle = '#00ff00';
//         ctx.fill();
//       }
//     });
//   }
// };

// const drawConnectors = (ctx: CanvasRenderingContext2D, points: number[][], width: number) => {
//   if (points.length < 2) return;

//   ctx.beginPath();
//   ctx.strokeStyle = '#00ff00';
//   ctx.lineWidth = width;

//   // Start from the first point
//   ctx.moveTo(points[0][0], points[0][1]);

//   // Draw lines to the rest of the points
//   for (let i = 1; i < points.length; i++) {
//     ctx.lineTo(points[i][0], points[i][1]);
//   }

//   ctx.stroke();
// };

import * as handpose from "@tensorflow-models/handpose";

export const drawHand = (
  predictions: handpose.AnnotatedPrediction[],
  ctx: CanvasRenderingContext2D
) => {
  predictions.forEach((prediction) => {
    const landmarks = prediction.landmarks;

    landmarks.forEach(([x, y]) => {
      ctx.beginPath();
      ctx.arc(x, y, 3, 0, 2 * Math.PI);
      ctx.fillStyle = "#00ff00";
      ctx.fill();
    });
  });
};
