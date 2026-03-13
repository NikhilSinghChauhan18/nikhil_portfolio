"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion";


import Hero from "./components/Hero";
import Achievements from "./components/Achievements";
import Experience from "./components/Experience";
import Skills from "./components/Skills";
import Education from "./components/Education";
import SplashScreen from "./components/SplashScreen";

export default function Portfolio() {

  const [loading, setLoading] = useState(true);

  const { scrollYProgress } = useScroll();

  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30
  });

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <main className="min-h-screen bg-black text-white">

      <AnimatePresence mode="wait">

        {loading ? (

          <SplashScreen key="loader" />

        ) : (

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
          >

            {/* Scroll Progress */}
            <motion.div
              className="fixed top-0 left-0 right-0 h-1 bg-indigo-500 origin-left z-50"
              style={{ scaleX }}
            />

            <Hero />
            <Achievements />
            <Experience />
            <Skills />
            <Education />

            <footer className="py-20 text-center border-t border-white/10 text-white/50 text-sm">
              <p>© {new Date().getFullYear()} Nikhil Singh Chauhan</p>
              <p className="mt-2 text-xs tracking-widest uppercase">
                Based in India • kuwarnikhilchauhan@gmail.com
              </p>
            </footer>

          </motion.div>

        )}

      </AnimatePresence>

    </main>
  );
}