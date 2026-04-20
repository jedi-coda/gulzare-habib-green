"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { IslamicPatternBg } from "./IslamicPattern";
import { ChevronDown } from "lucide-react";

export function HeroSection() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section
      id="hero"
      ref={ref}
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
      style={{ background: "linear-gradient(180deg, #0d2818 0%, #1a4a2e 60%, #0f2d1a 100%)" }}
    >
      {/* Animated geometric background */}
      <IslamicPatternBg opacity={0.06} animate />

      {/* Radial gold glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 40%, rgba(201,168,76,0.07) 0%, transparent 70%)",
        }}
        aria-hidden="true"
      />

      {/* Horizon line glow */}
      <div
        className="absolute left-0 right-0 pointer-events-none"
        style={{
          top: "60%",
          height: "1px",
          background: "linear-gradient(90deg, transparent, rgba(201,168,76,0.15), transparent)",
        }}
        aria-hidden="true"
      />

      {/* Mosque silhouette — #2d6a4f so it reads against the dark green bg */}
      <motion.div
        className="absolute bottom-0 left-0 right-0 flex justify-center items-end pointer-events-none"
        style={{ y }}
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 1440 320"
          className="w-full"
          style={{ opacity: 0.18 }}
          preserveAspectRatio="xMidYMax meet"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Large central dome */}
          <path d="M660 320 L660 200 Q720 80 780 200 L780 320Z" fill="#2d6a4f" />
          {/* Dome finial */}
          <rect x="717" y="72" width="6" height="30" fill="#2d6a4f" />
          <circle cx="720" cy="68" r="6" fill="#2d6a4f" />
          {/* Left minaret */}
          <rect x="590" y="160" width="16" height="160" fill="#2d6a4f" />
          <path d="M585 160 L598 110 L611 160Z" fill="#2d6a4f" />
          <circle cx="598" cy="108" r="5" fill="#2d6a4f" />
          {/* Right minaret */}
          <rect x="834" y="160" width="16" height="160" fill="#2d6a4f" />
          <path d="M829 160 L842 110 L855 160Z" fill="#2d6a4f" />
          <circle cx="842" cy="108" r="5" fill="#2d6a4f" />
          {/* Secondary smaller domes */}
          <path d="M610 320 L610 240 Q640 190 670 240 L670 320Z" fill="#2d6a4f" opacity="0.7" />
          <path d="M770 320 L770 240 Q800 190 830 240 L830 320Z" fill="#2d6a4f" opacity="0.7" />
          {/* Base building */}
          <rect x="520" y="270" width="400" height="50" fill="#2d6a4f" />
          {/* Arched windows — use bg colour for cutouts */}
          <path d="M560 270 L560 252 Q572 238 584 252 L584 270Z" fill="#0d2818" />
          <path d="M620 270 L620 252 Q632 238 644 252 L644 270Z" fill="#0d2818" />
          <path d="M796 270 L796 252 Q808 238 820 252 L820 270Z" fill="#0d2818" />
          <path d="M856 270 L856 252 Q868 238 880 252 L880 270Z" fill="#0d2818" />
        </svg>
      </motion.div>

      {/* Content */}
      <motion.div
        className="relative z-10 text-center px-6 max-w-5xl mx-auto"
        style={{ opacity }}
      >
        {/* Overline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex items-center justify-center gap-4 mb-8"
        >
          <div className="w-16 h-px bg-gold-500/50" />
          <span className="text-gold-500/80 text-xs tracking-[0.4em] uppercase font-body">
            Crawley · West Sussex · Est. 2013
          </span>
          <div className="w-16 h-px bg-gold-500/50" />
        </motion.div>

        {/* Main heading */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="font-display font-light mb-4 leading-none"
          style={{ fontSize: "clamp(3.5rem, 10vw, 9rem)", letterSpacing: "-0.02em" }}
        >
          <span className="gold-text">Gulzare Habib</span>
        </motion.h1>

        {/* Arabic subtitle */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="font-arabic text-gold-500/60 mb-3"
          style={{ fontSize: "clamp(1rem, 2.5vw, 1.75rem)", direction: "rtl" }}
        >
          گلزارِ حبیب
        </motion.div>

        {/* Subheading */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="text-cream/50 font-body tracking-widest uppercase mb-10"
          style={{ fontSize: "clamp(0.7rem, 1.5vw, 0.9rem)", letterSpacing: "0.25em" }}
        >
          Masjid &amp; Islamic Centre — Serving the Community Since 2013
        </motion.p>

        {/* Tagline */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="font-display font-light text-cream/90 mb-12"
          style={{ fontSize: "clamp(1.5rem, 4vw, 3rem)", letterSpacing: "-0.01em" }}
        >
          Help Us Build Something{" "}
          <span className="italic text-gold-400">Eternal</span>
        </motion.h2>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href="#donate"
            className="group relative px-8 py-4 bg-gold-500 hover:bg-gold-400 font-semibold tracking-widest uppercase text-sm transition-all duration-300 overflow-hidden"
            style={{ letterSpacing: "0.15em", color: "#0d2818" }}
          >
            <span className="relative z-10">Donate to the Build Appeal</span>
            <div className="absolute inset-0 bg-gold-300 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
          </a>
          <a
            href="#vision"
            className="px-8 py-4 border border-gold-500/40 text-gold-400 hover:border-gold-500 hover:text-gold-300 font-body tracking-widest uppercase text-sm transition-all duration-300"
            style={{ letterSpacing: "0.15em" }}
          >
            Learn More
          </a>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span
          className="text-gold-500/40 text-xs tracking-widest uppercase font-body"
          style={{ letterSpacing: "0.3em" }}
        >
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown size={18} className="text-gold-500/40" />
        </motion.div>
      </motion.div>
    </section>
  );
}
