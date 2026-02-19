import React, { useState } from "react";
import WebcamFeed from "./components/WebcamFeed.tsx";
import OutputDisplay from "./components/OutputDisplay.tsx";
import { motion } from "framer-motion";

const App: React.FC = () => {
  const [detectedText, setDetectedText] = useState<string>("");
  const [isDarkMode, setIsDarkMode] = useState<boolean>(false);

  const handleSignDetected = (text: string) => {
    setDetectedText((prev) => prev + " " + text);
  };

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
    document.documentElement.classList.toggle("dark");
  };

  return (
    <div
      className={`min-h-screen transition-colors duration-300 ${
        isDarkMode ? "dark bg-gray-900 text-white" : "bg-gray-50 text-gray-900"
      }`}
    >
      <div className="container mx-auto px-4 py-8">
        <header className="flex justify-between items-center mb-8">
          <motion.h1
            className="text-4xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            EchoLens
          </motion.h1>
          <button
            onClick={toggleDarkMode}
            className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
            aria-label="Toggle dark mode"
          >
            {isDarkMode ? "☀️" : "🌙"}
          </button>
        </header>

        <main className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <WebcamFeed onSignDetected={handleSignDetected} />
          <OutputDisplay detectedText={detectedText} />
        </main>

        <footer className="mt-12 text-center text-sm text-gray-500 dark:text-gray-400">
          <p>EchoLens - Bridging communication gaps with AI</p>
        </footer>
      </div>
    </div>
  );
};

export default App;
