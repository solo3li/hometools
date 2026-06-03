"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function SplashScreen({ children }: { children: React.ReactNode }) {
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSplash(false);
    }, 2500); // Show splash for 2.5 seconds
    return () => clearTimeout(timer);
  }, []);

  if (!showSplash) return <>{children}</>;

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center bg-white"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeInOut", delay: 2 }}
    >
      <div className="text-center flex flex-col items-center">
        <motion.div
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{
            type: "spring",
            stiffness: 260,
            damping: 20,
            duration: 1.5,
          }}
          className="relative"
        >
          {/* We'll use styled text for the logo since we don't have the image file hosted for the web app, 
              but it simulates the brand identity */}
          <div className="flex items-center space-x-reverse space-x-2">
            <span className="text-7xl font-bold text-[#f26522]">عُشَّ</span>
            <span className="text-7xl font-bold text-[#00a99d]">ك</span>
          </div>
          <motion.div 
            className="absolute top-0 right-0 -mr-6 mt-2 flex flex-col items-center gap-1"
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.5 }}
          >
            <div className="flex gap-1">
              <div className="w-3 h-3 rounded-full bg-[#f7941d]" />
              <div className="w-3 h-3 rounded-full bg-[#ed1e79]" />
            </div>
            <div className="w-3 h-3 rounded-full bg-[#00a99d]" />
          </motion.div>
        </motion.div>
        
        <motion.p
          className="mt-6 text-xl text-gray-500 font-medium tracking-wide"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.8 }}
        >
          قارن، وفّر، وافرش بيتك بذكاء
        </motion.p>
      </div>
    </motion.div>
  );
}
