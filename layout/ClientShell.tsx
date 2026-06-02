"use client";

import { useState, useCallback } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CinematicBackground } from "@/components/background/CinematicBackground";
import { CursorGlow } from "@/components/background/CursorGlow";
import { Loader } from "@/components/layout/Loader";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FloatingActions } from "@/components/layout/FloatingActions";
import { BackToTop } from "@/components/layout/BackToTop";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Services } from "@/components/sections/Services";
import { Projects } from "@/components/sections/Projects";
import { Stats } from "@/components/sections/Stats";
import { Contact } from "@/components/sections/Contact";

export function ClientShell() {
  const [loading, setLoading] = useState(true);
  const onLoaderComplete = useCallback(() => setLoading(false), []);

  return (
    <>
      <div className="grain-overlay" aria-hidden />
      <CinematicBackground />
      <CursorGlow />

      <AnimatePresence mode="wait">
        {loading && <Loader key="loader" onComplete={onLoaderComplete} />}
      </AnimatePresence>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: loading ? 0 : 1 }}
        transition={{ duration: 0.6, delay: loading ? 0 : 0.1 }}
      >
        <Navbar />
        <main>
          <Hero />
          <About />
          <Services />
          <Projects />
          <Stats />
          <Contact />
        </main>
        <Footer />
        <FloatingActions />
        <BackToTop />
      </motion.div>
    </>
  );
}
