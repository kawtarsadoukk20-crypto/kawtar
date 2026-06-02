"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useEffect, useState } from "react";

type LoaderProps = {
  onComplete: () => void;
};

export function Loader({ onComplete }: LoaderProps) {
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const startExit = setTimeout(() => setExiting(true), 2400);
    return () => clearTimeout(startExit);
  }, []);

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-void"
      initial={{ opacity: 1 }}
      animate={exiting ? { opacity: 0 } : { opacity: 1 }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      onAnimationComplete={() => {
        if (exiting) onComplete();
      }}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.75 }}
        animate={{
          opacity: 1,
          scale: exiting ? 1.08 : 1,
        }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        className="relative"
      >
        <motion.div
          animate={{
            filter: [
              "drop-shadow(0 0 24px rgba(34,211,238,0.35))",
              "drop-shadow(0 0 56px rgba(34,211,238,0.65))",
              "drop-shadow(0 0 32px rgba(34,211,238,0.4))",
            ],
          }}
          transition={{ duration: 2, repeat: Infinity, repeatType: "reverse" }}
        >
          <Image
            src="/logo.png"
            alt="IS LIGHTING"
            width={180}
            height={180}
            priority
            className="logo-loader h-auto w-40 md:w-48"
          />
        </motion.div>
      </motion.div>

      <motion.div
        className="mt-12 h-[2px] w-48 overflow-hidden rounded-full bg-white/5"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.35 }}
      >
        <motion.div
          className="h-full bg-gradient-to-r from-cyan-glow via-blue-plasma to-cyan-glow"
          initial={{ width: "0%" }}
          animate={{ width: "100%" }}
          transition={{ duration: 2.1, ease: [0.22, 1, 0.36, 1] }}
        />
      </motion.div>

      <motion.p
        className="mt-6 text-xs font-medium uppercase tracking-[0.35em] text-cyan-glow/60"
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        Powering forward
      </motion.p>
    </motion.div>
  );
}
