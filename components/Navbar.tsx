"use client";

import { motion } from "framer-motion";

export default function Navbar() {
  return (
    <motion.header
      initial={{ opacity: 0, y: -14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="fixed top-5 left-1/2 -translate-x-1/2 z-50 w-[92%] max-w-3xl"
    >
      <div className="rounded-2xl border border-white/10 bg-black/40 backdrop-blur-xl px-4 py-3">
        <div className="flex items-center justify-between">
          {/* Left: name chip */}
          <a
            href="#"
            className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold text-white/80 hover:bg-white/10 transition"
          >
            MJ
          </a>

          {/* Middle: links */}
          <nav className="hidden sm:flex items-center gap-1 text-sm">
            <a
              href="#projects"
              className="px-3 py-2 rounded-full text-white/70 hover:text-white hover:bg-white/10 transition"
            >
              Projects
            </a>
            <a
              href="#about"
              className="px-3 py-2 rounded-full text-white/70 hover:text-white hover:bg-white/10 transition"
            >
              About
            </a>
            <a
              href="#contact"
              className="px-3 py-2 rounded-full text-white/70 hover:text-white hover:bg-white/10 transition"
            >
              Contact
            </a>
          </nav>

          {/* Right: CTA */}
          <a
            href="#contact"
            className="rounded-full bg-white text-black px-4 py-2 text-sm font-semibold hover:bg-white/90 transition"
          >
            Hire me
          </a>
        </div>
      </div>
    </motion.header>
  );
}
