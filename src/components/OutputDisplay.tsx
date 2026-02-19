// import React, { useEffect, useRef, useState } from 'react';

// interface OutputDisplayProps {
//   detectedText: string;
// }

// const OutputDisplay: React.FC<OutputDisplayProps> = ({ detectedText }) => {
//   const [isSpeaking, setIsSpeaking] = useState(false);
//   const [history, setHistory] = useState<string[]>([]);
//   const endOfMessagesRef = useRef<HTMLDivElement>(null);
//   const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);

//   // Scroll to bottom of messages when new text is added
//   useEffect(() => {
//     endOfMessagesRef.current?.scrollIntoView({ behavior: 'smooth' });
//   }, [history]);

//   // Update history when new text is detected
//   useEffect(() => {
//     if (detectedText.trim()) {
//       setHistory(prev => [...prev, detectedText.trim()]);
//     }
//   }, [detectedText]);

//   // Text-to-speech function
//   const speakText = () => {
//     if (isSpeaking) {
//       window.speechSynthesis.cancel();
//       setIsSpeaking(false);
//       return;
//     }

//     if (!detectedText) return;

//     const utterance = new SpeechSynthesisUtterance(detectedText);
//     utteranceRef.current = utterance;

//     utterance.onend = () => {
//       setIsSpeaking(false);
//     };

//     utterance.onerror = (event) => {
//       console.error('SpeechSynthesis error:', event);
//       setIsSpeaking(false);
//     };

//     window.speechSynthesis.speak(utterance);
//     setIsSpeaking(true);
//   };

//   // Clean up speech synthesis on unmount
//   useEffect(() => {
//     return () => {
//       if (utteranceRef.current) {
//         window.speechSynthesis.cancel();
//       }
//     };
//   }, []);

//   const clearHistory = () => {
//     setHistory([]);
//   };

//   return (
//     <div className="flex flex-col h-full bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden">
//       <div className="p-4 border-b border-gray-200 dark:border-gray-700 flex justify-between items-center">
//         <h2 className="text-xl font-semibold text-gray-800 dark:text-white">Output</h2>
//         <div className="flex space-x-2">
//           <button
//             onClick={speakText}
//             disabled={!detectedText}
//             className={`p-2 rounded-full ${isSpeaking
//               ? 'bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400'
//               : 'bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400'
//             } hover:opacity-80 transition-opacity disabled:opacity-50`}
//             aria-label={isSpeaking ? 'Stop speaking' : 'Speak text'}
//           >
//             {isSpeaking ? '⏹️' : '🔊'}
//           </button>
//           <button
//             onClick={clearHistory}
//             disabled={history.length === 0}
//             className="p-2 rounded-full bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-300 hover:opacity-80 transition-opacity disabled:opacity-50"
//             aria-label="Clear history"
//           >
//             🗑️
//           </button>
//         </div>
//       </div>

//       <div className="flex-1 p-4 overflow-y-auto">
//         {history.length === 0 ? (
//           <div className="h-full flex items-center justify-center text-gray-500 dark:text-gray-400">
//             <p className="text-center">Your detected signs will appear here</p>
//           </div>
//         ) : (
//           <div className="space-y-3">
//             {history.map((text, index) => (
//               <div
//                 key={index}
//                 className="p-3 bg-gray-50 dark:bg-gray-700 rounded-lg text-gray-800 dark:text-gray-200"
//               >
//                 {text}
//               </div>
//             ))}
//             <div ref={endOfMessagesRef} />
//           </div>
//         )}
//       </div>

//       <div className="p-4 border-t border-gray-200 dark:border-gray-700">
//         <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
//           <p className="text-sm text-blue-700 dark:text-blue-300">
//             {detectedText || 'Make a sign in front of the camera...'}
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default OutputDisplay;

// import React, { useEffect, useRef, useState } from "react";

// interface OutputDisplayProps {
//   detectedText: string;
// }

// const OutputDisplay: React.FC<OutputDisplayProps> = ({ detectedText }) => {
//   const [isSpeaking, setIsSpeaking] = useState(false);
//   const [history, setHistory] = useState<string[]>([]);
//   const endRef = useRef<HTMLDivElement>(null);
//   const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);

//   // Scroll to bottom
//   useEffect(() => {
//     endRef.current?.scrollIntoView({ behavior: "smooth" });
//   }, [history]);

//   // Add new detected text (avoid duplicates)
//   useEffect(() => {
//     if (!detectedText.trim()) return;

//     setHistory((prev) => {
//       if (prev[prev.length - 1] === detectedText) return prev;
//       return [...prev, detectedText];
//     });
//   }, [detectedText]);

//   const speakText = () => {
//     if (!detectedText) return;

//     if (isSpeaking) {
//       window.speechSynthesis.cancel();
//       setIsSpeaking(false);
//       return;
//     }

//     const utterance = new SpeechSynthesisUtterance(detectedText);
//     utteranceRef.current = utterance;

//     utterance.onend = () => setIsSpeaking(false);
//     utterance.onerror = () => setIsSpeaking(false);

//     window.speechSynthesis.speak(utterance);
//     setIsSpeaking(true);
//   };

//   const clearHistory = () => {
//     setHistory([]);
//   };

//   return (
//     <div className="flex flex-col h-full bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden">
//       {/* Header */}
//       <div className="p-4 border-b flex justify-between items-center">
//         <h2 className="text-xl font-semibold">Output</h2>
//         <div className="flex gap-2">
//           <button onClick={speakText} disabled={!detectedText}>
//             🔊
//           </button>
//           <button onClick={clearHistory}>🗑️</button>
//         </div>
//       </div>

//       {/* History */}
//       <div className="flex-1 p-4 overflow-y-auto">
//         {history.length === 0 ? (
//           <p className="text-gray-500 text-center">
//             Your detected signs will appear here
//           </p>
//         ) : (
//           history.map((text, i) => (
//             <div
//               key={i}
//               className="p-3 mb-2 bg-gray-100 dark:bg-gray-700 rounded"
//             >
//               {text}
//             </div>
//           ))
//         )}
//         <div ref={endRef} />
//       </div>

//       {/* Current Output */}
//       <div className="p-4 border-t">
//         <div className="p-3 bg-blue-100 rounded">
//           {detectedText || "Make a sign in front of the camera..."}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default OutputDisplay;

// import React, { useEffect, useRef, useState } from "react";

// interface OutputDisplayProps {
//   detectedText: string;
// }

// const OutputDisplay: React.FC<OutputDisplayProps> = ({ detectedText }) => {
//   const [isSpeaking, setIsSpeaking] = useState(false);
//   const [history, setHistory] = useState<string[]>([]);
//   const endRef = useRef<HTMLDivElement>(null);
//   const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);

//   // Auto scroll ONLY history
//   useEffect(() => {
//     endRef.current?.scrollIntoView({ behavior: "smooth" });
//   }, [history]);

//   // Update history on new sign
//   useEffect(() => {
//     if (!detectedText.trim()) return;

//     setHistory((prev) => {
//       if (prev[prev.length - 1] === detectedText) return prev;
//       return [...prev, detectedText];
//     });
//   }, [detectedText]);

//   const speakText = () => {
//     if (!detectedText) return;

//     if (isSpeaking) {
//       window.speechSynthesis.cancel();
//       setIsSpeaking(false);
//       return;
//     }

//     const utterance = new SpeechSynthesisUtterance(detectedText);
//     utteranceRef.current = utterance;

//     utterance.onend = () => setIsSpeaking(false);
//     utterance.onerror = () => setIsSpeaking(false);

//     window.speechSynthesis.speak(utterance);
//     setIsSpeaking(true);
//   };

//   const clearHistory = () => setHistory([]);

//   return (
//     // 🔒 FIXED HEIGHT CARD
//     <div className="flex flex-col h-[500px] bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden">
//       {/* HEADER (FIXED) */}
//       <div className="p-4 border-b flex justify-between items-center shrink-0">
//         <h2 className="text-xl font-semibold">Output</h2>
//         <div className="flex gap-2">
//           <button onClick={speakText} disabled={!detectedText}>
//             🔊
//           </button>
//           <button onClick={clearHistory}>🗑️</button>
//         </div>
//       </div>

//       {/* HISTORY (SCROLLABLE ONLY) */}
//       <div className="flex-1 overflow-y-auto p-4 space-y-2">
//         {history.length === 0 ? (
//           <p className="text-gray-500 text-center">
//             Your detected signs will appear here
//           </p>
//         ) : (
//           history.map((text, i) => (
//             <div
//               key={i}
//               className="p-3 bg-gray-100 dark:bg-gray-700 rounded text-sm"
//             >
//               {text}
//             </div>
//           ))
//         )}
//         <div ref={endRef} />
//       </div>

//       {/* CURRENT OUTPUT (FIXED, ALWAYS VISIBLE) */}
//       <div className="p-4 border-t shrink-0 bg-blue-50 dark:bg-blue-900/20">
//         <p className="text-sm font-medium text-blue-700 dark:text-blue-300">
//           {detectedText || "Make a sign in front of the camera..."}
//         </p>
//       </div>
//     </div>
//   );
// };

// export default OutputDisplay;

// import React, { useState, useRef } from "react";

// interface OutputDisplayProps {
//   detectedText: string;
// }

// const OutputDisplay: React.FC<OutputDisplayProps> = ({ detectedText }) => {
//   const [isSpeaking, setIsSpeaking] = useState(false);
//   const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);

//   const speakText = () => {
//     if (!detectedText) return;

//     if (isSpeaking) {
//       window.speechSynthesis.cancel();
//       setIsSpeaking(false);
//       return;
//     }

//     const utterance = new SpeechSynthesisUtterance(detectedText);
//     utteranceRef.current = utterance;

//     utterance.onend = () => setIsSpeaking(false);
//     utterance.onerror = () => setIsSpeaking(false);

//     window.speechSynthesis.speak(utterance);
//     setIsSpeaking(true);
//   };

//   return (
//     <div className="flex flex-col h-[300px] bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden">
//       {/* HEADER */}
//       <div className="p-4 border-b flex justify-between items-center">
//         <h2 className="text-xl font-semibold">Output</h2>
//         <button onClick={speakText} disabled={!detectedText}>
//           🔊
//         </button>
//       </div>

//       {/* SINGLE OUTPUT */}
//       <div className="flex-1 flex items-center justify-center">
//         <p className="text-2xl font-bold text-blue-600 dark:text-blue-300">
//           {detectedText || "Make a sign in front of the camera..."}
//         </p>
//       </div>
//     </div>
//   );
// };

// export default OutputDisplay;

// import React, { useEffect, useRef, useState } from "react";

// interface OutputDisplayProps {
//   detectedText: string;
// }

// const OutputDisplay: React.FC<OutputDisplayProps> = ({ detectedText }) => {
//   const [current, setCurrent] = useState<string>("");
//   const [history, setHistory] = useState<string[]>([]);
//   const endRef = useRef<HTMLDivElement>(null);

//   useEffect(() => {
//     if (!detectedText) return;

//     setCurrent((prev) => {
//       if (!prev) return detectedText;

//       if (prev !== detectedText) {
//         setHistory((h) => [...h, prev]);
//         return detectedText;
//       }

//       return prev;
//     });
//   }, [detectedText]);

//   useEffect(() => {
//     endRef.current?.scrollIntoView({ behavior: "smooth" });
//   }, [history]);

//   return (
//     <div className="flex flex-col h-[450px] bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden">
//       {/* HEADER */}
//       <div className="p-4 border-b">
//         <h2 className="text-xl font-semibold">Output</h2>
//       </div>

//       {/* CURRENT OUTPUT */}
//       <div className="p-6 flex items-center justify-center bg-blue-50 dark:bg-blue-900/20">
//         <p className="text-2xl font-bold text-blue-700 dark:text-blue-300">
//           {current || "Make a sign in front of the camera..."}
//         </p>
//       </div>

//       {/* HISTORY (SCROLLABLE) */}
//       <div className="flex-1 overflow-y-auto p-4 space-y-2">
//         {history.map((text, i) => (
//           <div
//             key={i}
//             className="p-2 text-sm bg-gray-100 dark:bg-gray-700 rounded"
//           >
//             {text}
//           </div>
//         ))}
//         <div ref={endRef} />
//       </div>
//     </div>
//   );
// };

// export default OutputDisplay;

import React, { useEffect, useRef, useState } from "react";

interface OutputDisplayProps {
  detectedText: string;
}

const OutputDisplay: React.FC<OutputDisplayProps> = ({ detectedText }) => {
  const [current, setCurrent] = useState<string>("");
  const [history, setHistory] = useState<string[]>([]);
  const endRef = useRef<HTMLDivElement>(null);
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);

  // Move previous → history, update current
  useEffect(() => {
    if (!detectedText) return;

    setCurrent((prev) => {
      if (!prev) return detectedText;

      if (prev !== detectedText) {
        setHistory((h) => [...h, prev]);
        return detectedText;
      }
      return prev;
    });
  }, [detectedText]);

  // Auto-scroll history
  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [history]);

  // 🔊 Speak
  const speakText = () => {
    if (!current) return;

    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(current);
    utteranceRef.current = utterance;
    window.speechSynthesis.speak(utterance);
  };

  // 🗑️ Clear all
  const clearAll = () => {
    window.speechSynthesis.cancel();
    setCurrent("");
    setHistory([]);
  };

  return (
    <div className="flex flex-col h-[450px] bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden">
      {/* HEADER */}
      <div className="p-4 border-b flex justify-between items-center">
        <h2 className="text-xl font-semibold">Output</h2>
        <div className="flex gap-3 text-xl">
          <button onClick={speakText} title="Speak">
            🔊
          </button>
          <button onClick={clearAll} title="Clear">
            🗑️
          </button>
        </div>
      </div>

      {/* CURRENT OUTPUT */}
      <div className="p-6 flex items-center justify-center bg-blue-50 dark:bg-blue-900/20">
        <p className="text-2xl font-bold text-blue-700 dark:text-blue-300">
          {current || "Make a sign in front of the camera..."}
        </p>
      </div>

      {/* HISTORY */}
      <div className="flex-1 overflow-y-auto p-4 space-y-2">
        {history.map((text, i) => (
          <div
            key={i}
            className="p-2 text-sm bg-gray-100 dark:bg-gray-700 rounded"
          >
            {text}
          </div>
        ))}
        <div ref={endRef} />
      </div>
    </div>
  );
};

export default OutputDisplay;
