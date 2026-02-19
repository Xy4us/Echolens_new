// import React, { useRef, useEffect, useCallback } from "react";
// import Webcam from "react-webcam";
// import * as tf from "@tensorflow/tfjs";
// import * as handpose from "@tensorflow-models/handpose";
// import { drawHand } from "../utils/draw.ts";

// interface WebcamFeedProps {
//   onSignDetected: (text: string) => void;
// }

// const WebcamFeed: React.FC<WebcamFeedProps> = ({ onSignDetected }) => {
//   const webcamRef = useRef<Webcam>(null);
//   const canvasRef = useRef<HTMLCanvasElement>(null);
//   const modelRef = useRef<handpose.HandPose | null>(null);
//   const animationRef = useRef<number>();
//   const lastPredictionTime = useRef<number>(0);
//   const predictionCooldown = 1000;

//   const loadModel = useCallback(async () => {
//     await tf.ready();
//     const model = await handpose.load();
//     modelRef.current = model;
//   }, []);

//   // Detect hand landmarks
//   const detectHand = useCallback(async () => {
//     if (!modelRef.current || !webcamRef.current || !canvasRef.current) return;

//     const video = webcamRef.current.video;
//     if (!video) return;

//     const canvas = canvasRef.current;
//     const ctx = canvas.getContext("2d");
//     if (!ctx) return;

//     // Set canvas dimensions to match video
//     canvas.width = video.videoWidth;
//     canvas.height = video.videoHeight;

//     // Get hand landmarks
//     const predictions = await modelRef.current.estimateHands(video);

//     // Clear previous drawings
//     ctx.clearRect(0, 0, canvas.width, canvas.height);

//     if (predictions.length > 0) {
//       drawHand(predictions, ctx);

//       const now = Date.now();
//       if (now - lastPredictionTime.current > predictionCooldown) {
//         lastPredictionTime.current = now;

//         const numFingers = predictions[0].landmarks.length;
//         onSignDetected(`Sign detected with ${numFingers} landmarks`);
//       }
//     }

//     animationRef.current = requestAnimationFrame(detectHand);
//   }, [onSignDetected]);

//   useEffect(() => {
//     loadModel().then(() => {
//       if (webcamRef.current) {
//         detectHand();
//       }
//     });

//     return () => {
//       if (animationRef.current) {
//         cancelAnimationFrame(animationRef.current);
//       }
//     };
//   }, [loadModel, detectHand]);

//   return (
//     <div className="relative rounded-xl overflow-hidden shadow-lg bg-gray-200 dark:bg-gray-800 aspect-video">
//       <Webcam
//         ref={webcamRef}
//         audio={false}
//         screenshotFormat="image/jpeg"
//         videoConstraints={{
//           width: 1280,
//           height: 720,
//           facingMode: "user",
//         }}
//         className="w-full h-auto"
//       />
//       <canvas
//         ref={canvasRef}
//         className="absolute top-0 left-0 w-full h-full pointer-events-none"
//       />
//     </div>
//   );
// };

// export default WebcamFeed;

// import React, { useRef, useEffect, useCallback } from "react";
// import Webcam from "react-webcam";
// import * as tf from "@tensorflow/tfjs";
// import * as handpose from "@tensorflow-models/handpose";
// import { drawHand } from "../utils/draw.ts";

// interface WebcamFeedProps {
//   onSignDetected: (text: string) => void;
// }

// const WebcamFeed: React.FC<WebcamFeedProps> = ({ onSignDetected }) => {
//   const webcamRef = useRef<Webcam>(null);
//   const canvasRef = useRef<HTMLCanvasElement>(null);
//   const modelRef = useRef<handpose.HandPose | null>(null);
//   const animationRef = useRef<number>();

//   const lastGesture = useRef<string>("");
//   const stableGesture = useRef<string>("");
//   const stableCount = useRef<number>(0);
//   const REQUIRED_FRAMES = 7;

//   const loadModel = async () => {
//     await tf.ready();
//     modelRef.current = await handpose.load();
//   };

//   // 👇 Gesture detection logic
//   const detectGesture = (landmarks: number[][]): string => {
//     const wrist = landmarks[0];

//     const thumb = landmarks[4];
//     const index = landmarks[8];
//     const middle = landmarks[12];
//     const ring = landmarks[16];
//     const pinky = landmarks[20];

//     const up = (p: number[]) => p[1] < wrist[1] - 15;
//     const down = (p: number[]) => p[1] > wrist[1] + 15;

//     /* 👍 Thumbs Up */
//     if (up(thumb) && down(index) && down(middle) && down(ring) && down(pinky))
//       return "👍 Thumbs Up";

//     /* 👌 OK */
//     const okDist = Math.hypot(thumb[0] - index[0], thumb[1] - index[1]);
//     if (okDist < 25 && up(middle) && up(ring) && up(pinky)) return "👌 OK";

//     /* ✌️ Peace */
//     if (up(index) && up(middle) && down(ring) && down(pinky)) return "✌️ Peace";

//     /* 👉 Pointing */
//     if (up(index) && down(middle) && down(ring) && down(pinky))
//       return "👉 Pointing";

//     /* 🤘 Rock */
//     if (up(index) && down(middle) && down(ring) && up(pinky)) return "🤘 Rock";

//     /* ✊ Fist */
//     if (down(index) && down(middle) && down(ring) && down(pinky))
//       return "✊ Fist";

//     /* ✋ Open Palm (LAST & STRICT) */
//     if (up(index) && up(middle) && up(ring) && up(pinky) && down(thumb))
//       return "✋ Open Palm";

//     return "";
//   };

//   const detectHand = useCallback(async () => {
//     if (!modelRef.current || !webcamRef.current || !canvasRef.current) return;

//     const video = webcamRef.current.video;
//     if (!video) return;

//     const canvas = canvasRef.current;
//     const ctx = canvas.getContext("2d");
//     if (!ctx) return;

//     canvas.width = video.videoWidth;
//     canvas.height = video.videoHeight;

//     const predictions = await modelRef.current.estimateHands(video);
//     ctx.clearRect(0, 0, canvas.width, canvas.height);

//     if (predictions.length > 0) {
//       drawHand(predictions, ctx);

//       const gesture = detectGesture(predictions[0].landmarks);
//       if (gesture && gesture !== lastGesture.current) {
//         lastGesture.current = gesture;
//         onSignDetected(gesture);
//       }
//     }

//     animationRef.current = requestAnimationFrame(detectHand);
//   }, [onSignDetected]);

//   useEffect(() => {
//     loadModel().then(() => {
//       detectHand();
//     });

//     return () => {
//       if (animationRef.current) {
//         cancelAnimationFrame(animationRef.current);
//       }
//     };
//   }, [detectHand]);

//   return (
//     <div className="relative rounded-xl overflow-hidden">
//       <Webcam ref={webcamRef} audio={false} className="w-full" />
//       <canvas ref={canvasRef} className="absolute top-0 left-0" />
//     </div>
//   );
// };

// export default WebcamFeed;

import React, { useRef, useEffect, useCallback } from "react";
import Webcam from "react-webcam";
import * as tf from "@tensorflow/tfjs";
import * as handpose from "@tensorflow-models/handpose";
import { drawHand } from "../utils/draw.ts";

interface WebcamFeedProps {
  onSignDetected: (text: string) => void;
}

const WebcamFeed: React.FC<WebcamFeedProps> = ({ onSignDetected }) => {
  const webcamRef = useRef<Webcam>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const modelRef = useRef<handpose.HandPose | null>(null);
  const animationRef = useRef<number | null>(null);

  // 🔒 Stability refs
  const lastGesture = useRef<string>("");
  const stableGesture = useRef<string>("");
  const stableCount = useRef<number>(0);
  const REQUIRED_FRAMES = 7;

  // Load model
  const loadModel = async () => {
    await tf.ready();
    modelRef.current = await handpose.load();
  };

  // 👇 PERFECTED gesture detection logic
  // const detectGesture = (landmarks: number[][]): string => {
  //   const wrist = landmarks[0];

  //   const thumb = landmarks[4];
  //   const index = landmarks[8];
  //   const middle = landmarks[12];
  //   const ring = landmarks[16];
  //   const pinky = landmarks[20];

  //   const up = (p: number[]) => p[1] < wrist[1] - 15;
  //   const down = (p: number[]) => p[1] > wrist[1] + 15;

  //   /* 👍 Thumbs Up */
  //   if (up(thumb) && down(index) && down(middle) && down(ring) && down(pinky))
  //     return "👍 Thumbs Up";

  //   /* 👌 OK */
  //   const okDist = Math.hypot(thumb[0] - index[0], thumb[1] - index[1]);
  //   if (okDist < 25 && up(middle) && up(ring) && up(pinky)) return "👌 OK";

  //   /* ✌️ Peace */
  //   if (up(index) && up(middle) && down(ring) && down(pinky)) return "✌️ Peace";

  //   /* 👉 Pointing */
  //   if (up(index) && down(middle) && down(ring) && down(pinky))
  //     return "👉 Pointing";

  //   /* 🤘 Rock */
  //   if (up(index) && down(middle) && down(ring) && up(pinky)) return "🤘 Rock";

  //   /* ✊ Fist */
  //   if (down(index) && down(middle) && down(ring) && down(pinky))
  //     return "✊ Fist";

  //   /* ✋ Open Palm (LAST & STRICT) */
  //   if (up(index) && up(middle) && up(ring) && up(pinky) && down(thumb))
  //     return "✋ Open Palm";

  //   return "";
  // };

  const detectGesture = (landmarks: number[][]): string => {
    const wrist = landmarks[0];

    const thumb = landmarks[4];
    const index = landmarks[8];
    const middle = landmarks[12];
    const ring = landmarks[16];
    const pinky = landmarks[20];

    const up = (p: number[]) => p[1] < wrist[1] - 20;
    const down = (p: number[]) => p[1] > wrist[1] + 20;

    /* 👍 Thumbs Up */
    if (up(thumb) && down(index) && down(middle) && down(ring) && down(pinky))
      return "👍 Thumbs Up";

    /* ✌️ Peace */
    if (up(index) && up(middle) && down(ring) && down(pinky)) return "✌️ Peace";

    /* 👉 Pointing */
    if (up(index) && down(middle) && down(ring) && down(pinky))
      return "👉 Pointing";

    /* 🤘 Rock */
    if (up(index) && down(middle) && down(ring) && up(pinky)) return "🤘 Rock";

    /* ✊ Fist */
    if (down(index) && down(middle) && down(ring) && down(pinky))
      return "✊ Fist";

    /* 👌 OK (VERY STRICT – AFTER OTHERS) */
    const okDist = Math.hypot(thumb[0] - index[0], thumb[1] - index[1]);

    const indexBent = index[1] > landmarks[6][1]; // tip below middle joint

    if (
      okDist < 18 && // MUCH smaller distance
      indexBent && // index must be bent
      up(middle) &&
      up(ring) &&
      up(pinky)
    ) {
      return "👌 OK";
    }

    /* ✋ Open Palm (LAST – MOST GENERIC) */
    if (up(index) && up(middle) && up(ring) && up(pinky) && up(thumb)) {
      return "✋ Open Palm";
    }

    return "";
  };

  // Main detection loop
  const detectHand = useCallback(async () => {
    if (!modelRef.current || !webcamRef.current || !canvasRef.current) return;

    const video = webcamRef.current.video;
    if (!video || video.readyState !== 4) {
      animationRef.current = requestAnimationFrame(detectHand);
      return;
    }

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    const predictions = await modelRef.current.estimateHands(video);
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    if (predictions.length > 0) {
      drawHand(predictions, ctx);

      const gesture = detectGesture(predictions[0].landmarks);

      // 🧠 STABILITY LOGIC (CRITICAL)
      if (!gesture) {
        stableGesture.current = "";
        stableCount.current = 0;
      } else if (gesture === stableGesture.current) {
        stableCount.current += 1;
      } else {
        stableGesture.current = gesture;
        stableCount.current = 1;
      }

      if (
        stableCount.current >= REQUIRED_FRAMES &&
        gesture !== lastGesture.current
      ) {
        lastGesture.current = gesture;
        onSignDetected(gesture);
      }
    }

    animationRef.current = requestAnimationFrame(detectHand);
  }, [onSignDetected]);

  useEffect(() => {
    loadModel().then(() => {
      detectHand();
    });

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [detectHand]);

  return (
    <div className="relative rounded-xl overflow-hidden">
      <Webcam
        ref={webcamRef}
        audio={false}
        className="w-full"
        videoConstraints={{ facingMode: "user" }}
      />
      <canvas
        ref={canvasRef}
        className="absolute top-0 left-0 w-full h-full pointer-events-none"
      />
    </div>
  );
};

export default WebcamFeed;
