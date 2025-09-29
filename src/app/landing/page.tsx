// app/landing/page.tsx
"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import styles from "./landing.module.css";

export default function LandingPage() {
  const [showContent, setShowContent] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setShowContent(true), 300);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className={styles.container}>
      <div className={styles.inner}>
        {/* Pulsing bubble */}
        <motion.div
          className={styles.bubbleWrapper}
          animate={{ scale: [1, 1.15, 1] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
        >
          <div className={styles.bubbleAura}></div>
          <div className={styles.bubble}>
            <span className={styles.ac}>AC</span>
          </div>
        </motion.div>

        {/* App name */}
        <motion.h1
          className={styles.title}
          initial={{ opacity: 0 }}
          animate={{ opacity: showContent ? 1 : 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          AfroChat
        </motion.h1>

        {/* Tagline */}
        <motion.p
          className={styles.tagline}
          initial={{ opacity: 0 }}
          animate={{ opacity: showContent ? 1 : 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
        >
          Connect. Collaborate. Celebrate.
        </motion.p>

        {/* Loader */}
        {showContent && (
          <motion.div
            className={styles.loader}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 1.0 }}
          />
        )}
      </div>
    </div>
  );
}
