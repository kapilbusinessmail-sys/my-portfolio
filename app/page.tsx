"use client";

import { motion } from "framer-motion";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();

  return (
    <main className="relative h-screen flex items-center justify-center bg-black text-white overflow-hidden">

      {/* 🔥 BACKGROUND GLOW */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.08),transparent_60%)]" />

      {/* 🔥 ANIMATED GRID / LINES */}
      <div className="absolute inset-0 opacity-20 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:40px_40px]" />

      {/* 🔥 CONTENT */}
      <div className="relative z-10 text-center space-y-8 px-6">

        {/* LINE 1 */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 0.8, y: 0 }}
          transition={{ duration: 2 }}
          className="text-gray-400 text-lg md:text-xl tracking-wide"
        >
          What you are seeing is not meant to be understood instantly.
        </motion.p>

        {/* LINE 2 */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 0.8, y: 0 }}
          transition={{ delay: 2, duration: 2 }}
          className="text-gray-500 text-base md:text-lg tracking-wider"
        >
          It is meant to be entered.
        </motion.p>

        {/* 🔥 GLOW LINE */}
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: "120px" }}
          transition={{ delay: 3.5, duration: 1 }}
          className="h-[1px] bg-white mx-auto opacity-50"
        />

        {/* 🔥 BUTTON */}
        <motion.button
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 4.5, duration: 1 }}
          whileHover={{ scale: 1.05 }}
          onClick={() => router.push("/system")}
          className="mt-4 px-8 py-2 border border-white/40 
          text-sm tracking-widest uppercase 
          hover:bg-white hover:text-black 
          transition-all duration-300 
          backdrop-blur-md bg-white/5
          shadow-[0_0_20px_rgba(255,255,255,0.15)]"
        >
          {/* Initiate */}
          Go Ahead
        </motion.button>

      </div>

      {/* 🔥 SUBTLE FLOATING LIGHT */}
      <motion.div
        animate={{ y: [0, -20, 0] }}
        transition={{ duration: 6, repeat: Infinity }}
        className="absolute bottom-10 w-32 h-32 bg-white/10 blur-3xl rounded-full"
      />

    </main>
  );
}