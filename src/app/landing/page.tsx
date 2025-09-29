// app/landing/page.tsx
"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function LandingPage() {
  const [showContent, setShowContent] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setShowContent(true), 300);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-orange-500 via-purple-800 to-slate-900 text-white">
      <div className="flex flex-col items-center space-y-10">
        {/* Pulsing circular bubble */}
        <motion.div
          className="relative flex items-center justify-center"
          animate={{ scale: [1, 1.15, 1] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
        >
          <div className="absolute w-40 h-40 rounded-full bg-white/20"></div>
          <div className="w-28 h-28 rounded-full bg-white flex items-center justify-center shadow-lg relative z-10">
            {/* "AC" inside bubble */}
            <span className="text-4xl font-extrabold text-blue-700">AC</span>
          </div>
        </motion.div>

        {/* App Name */}
        <motion.h1
          className="text-5xl font-extrabold"
          initial={{ opacity: 0 }}
          animate={{ opacity: showContent ? 1 : 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          AfroChat
        </motion.h1>

        {/* Tagline */}
        <motion.p
          className="text-lg text-center text-white/80 max-w-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: showContent ? 1 : 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
        >
          Connect. Collaborate. Celebrate.
        </motion.p>

        {/* Progress indicator */}
        {showContent && (
          <motion.div
            className="w-10 h-10 border-4 border-white/40 border-t-white rounded-full animate-spin mt-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 1.0 }}
          />
        )}
      </div>
    </div>
  );
}
