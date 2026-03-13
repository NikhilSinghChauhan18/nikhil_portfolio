"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center px-6 lg:px-24 text-center">
      
      <div className="max-w-4xl">

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl md:text-6xl font-bold tracking-tight"
        >
          Nikhil Singh Chauhan
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mt-6 text-lg text-white/60"
        >
          Software Engineer • AIML Student • SIH 2025 Winner
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mt-10 flex justify-center gap-6"
        >

          <a
            href="https://github.com/"
            target="_blank"
            className="px-6 py-3 rounded-xl bg-indigo-500 hover:bg-indigo-600 transition"
          >
            GitHub
          </a>

          <a
            href="www.linkedin.com/in/nikhil-singh-chauhan-7a0646277"
            target="_blank"
            className="px-6 py-3 rounded-xl border border-white/20 hover:border-indigo-400 transition"
          >
            LinkedIn
          </a>
          
          <a
            href="https://leetcode.com/u/11123456/"
            target="_blank"
            className="px-6 py-3 rounded-xl border border-white/20 hover:border-indigo-400 transition"
          >
            Leetcode
          </a>
        </motion.div>

      </div>

    </section>
  );
}