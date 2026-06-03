"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function SplashScreen({ children }: { children: React.ReactNode }) {
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSplash(false);
    }, 2800); // Show splash for a bit longer to feel unhurried
    return () => clearTimeout(timer);
  }, []);

  if (!showSplash) return <>{children}</>;

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[var(--color-eshk-primary)]"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeInOut", delay: 2.2 }}
    >
      <div className="text-center flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 1.5,
            ease: "easeOut",
          }}
          className="relative"
        >
          <div className="flex items-center space-x-reverse space-x-1 tracking-widest">
            <span className="text-5xl md:text-6xl font-light text-white">عُشَّ</span>
            <span className="text-5xl md:text-6xl font-light text-[var(--color-eshk-accent)]">ك</span>
          </div>
          <motion.div 
            className="w-12 h-px bg-[var(--color-eshk-accent)] mx-auto mt-6"
            initial={{ width: 0 }}
            animate={{ width: 48 }}
            transition={{ delay: 0.8, duration: 1, ease: "easeInOut" }}
          />
        </motion.div>
        
        <motion.p
          className="mt-6 text-sm md:text-base text-gray-400 font-light tracking-wider uppercase"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 1 }}
        >
          الفخامة في تجهيز منزلك
        </motion.p>
      </div>
    </motion.div>
  );
}
