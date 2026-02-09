// src/pages/LoadingScreen.tsx
import React, { useEffect } from "react";

interface LoadingScreenProps {
  onFinish: () => void; // callback after loading
}

const LoadingScreen: React.FC<LoadingScreenProps> = ({ onFinish }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onFinish();
    }, 2000); // 2 seconds delay
    return () => clearTimeout(timer);
  }, [onFinish]);

  return (
    <div className="w-full h-screen flex flex-col items-center justify-center bg-gradient-to-r from-[#213448] via-[#547792] to-[#94B4C1]">
      <h1 className="text-3xl font-bold text-white mb-6">TaskFlow System</h1>
      <div className="w-12 h-12 border-4 border-white border-t-[#EAE0CF] rounded-full animate-spin"></div>
      <p className="mt-4 text-white text-lg">Preparing your workspace...</p>
    </div>
  );
};

export default LoadingScreen;