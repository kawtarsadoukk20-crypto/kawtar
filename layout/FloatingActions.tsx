"use client";

import { company } from "@/lib/data";
import { Mail, MessageCircle } from "lucide-react";
import { motion } from "framer-motion";

export function FloatingActions() {
  return (
    <div
      className="fixed bottom-8 right-6 z-40 flex flex-col gap-3 md:right-10"
      aria-label="Quick contact"
    >
      <motion.a
        href={`https://wa.me/${company.whatsapp.replace(/\D/g, "")}`}
        target="_blank"
        rel="noopener noreferrer"
        className="glass-button flex h-14 w-14 items-center justify-center rounded-full text-cyan-glow"
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        animate={{ y: [0, -4, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        aria-label="WhatsApp"
      >
        <MessageCircle className="h-6 w-6" />
      </motion.a>
      <motion.a
        href={`mailto:${company.email}`}
        className="glass-button flex h-14 w-14 items-center justify-center rounded-full text-cyan-glow"
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        aria-label="Email"
      >
        <Mail className="h-6 w-6" />
      </motion.a>
    </div>
  );
}
