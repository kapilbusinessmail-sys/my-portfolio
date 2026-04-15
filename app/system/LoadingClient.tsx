"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function LoadingClient() {
  const [text, setText] = useState("");
  const fullText = "Initializing System Access...";

  // 🔥 typing effect
  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      setText(fullText.slice(0, i));
      i++;
      if (i > fullText.length) clearInterval(interval);
    }, 50);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative h-screen w-screen bg-black text-white flex items-center justify-center overflow-hidden">

      {/* 🌌 DEEP BACKGROUND */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.12),transparent_70%)]" />

      {/* 🔲 GRID */}
      <div className="absolute inset-0 opacity-20 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:40px_40px]" />

      {/* 🔥 FLOATING LIGHT ENERGY */}
      <motion.div
        animate={{ y: [0, -40, 0], opacity: [0.2, 0.6, 0.2] }}
        transition={{ duration: 6, repeat: Infinity }}
        className="absolute w-72 h-72 bg-white/10 blur-3xl rounded-full"
      />

      {/* 🔥 MAIN CONTENT */}
      <div className="relative z-10 flex flex-col items-center gap-8">

        {/* ⚡ ENERGY RING */}
        <motion.div
          animate={{ rotate: 360, scale: [1, 1.1, 1] }}
          transition={{ repeat: Infinity, duration: 5, ease: "linear" }}
          className="w-24 h-24 rounded-full border border-white/20 flex items-center justify-center"
        >
          <div className="w-16 h-16 border-t border-white/70 rounded-full animate-spin" />
        </motion.div>

        {/* 🔤 TYPING TEXT */}
        <p className="text-gray-400 text-sm tracking-widest uppercase">
          {text}
        </p>

        {/* ⚡ SUBTEXT */}
        <motion.p
          animate={{ opacity: [0, 1, 0] }}
          transition={{ duration: 4, repeat: Infinity }}
          className="text-gray-500 text-xs"
        >
          Aligning dimensions...
        </motion.p>

      </div>

      {/* 🔥 BOTTOM PULSE */}
      <motion.div
        animate={{ scale: [1, 1.3, 1], opacity: [0.2, 0.5, 0.2] }}
        transition={{ duration: 5, repeat: Infinity }}
        className="absolute bottom-10 w-40 h-40 bg-white/10 blur-3xl rounded-full"
      />

    </div>
  );
}