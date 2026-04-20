"use client";

import { useRef, useEffect, useState } from "react";
import { motion, useInView } from "framer-motion";
import { IslamicDivider, IslamicPatternBg } from "./IslamicPattern";
import { Building2, Users, Car } from "lucide-react";

const RAISED = 462000;
const GOAL = 2000000;
const PERCENT = Math.round((RAISED / GOAL) * 100);

function formatGBP(n: number) {
  return "\u00a3" + n.toLocaleString("en-GB");
}

const features = [
  {
    icon: Building2,
    title: "A Masjid for Generations",
    body: "Four storeys of sacred space — capacity for 1,500+ worshippers across dedicated prayer halls for men, women, and families. State-of-the-art modern wudu facilities throughout.",
  },
  {
    icon: Users,
    title: "Children\u2019s Community Centre",
    body: "A dedicated ground-floor children\u2019s educational wing — Quran classes, Arabic tuition, and after-school programmes. A place where the next generation of our community finds its roots.",
  },
  {
    icon: Car,
    title: "Underground Parking",
    body: "80 vehicle underground car park — ending the parking difficulties that have impacted our neighbours for years. Building community relationships, not just a building.",
  },
];

function ProgressBar() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [width, setWidth] = useState(0);

  useEffect(() => {
    if (inView) {
      const timer = setTimeout(() => setWidth(PERCENT), 200);
      return () => clearTimeout(timer);
    }
  }, [inView]);

  return (
    <div ref={ref} className="w-full">
      <div className="flex justify-between items-baseline mb-3">
        <span className="font-display text-2xl font-semibold gold-text">
          {formatGBP(RAISED)} raised
        </span>
        <span className="text-cream/40 text-sm font-body">of {formatGBP(GOAL)} goal</span>
      </div>
      <div
        className="relative h-2 rounded-full overflow-hidden"
        style={{ background: "rgba(201,168,76,0.12)" }}
      >
        <div
          className="absolute left-0 top-0 bottom-0 rounded-full transition-all ease-out"
          style={{
            width: `${width}%`,
            transitionDuration: "2s",
            background: "linear-gradient(90deg, #9a7a2e, #c9a84c, #e8d08a, #c9a84c)",
          }}
        />
        <div
          className="absolute top-0 bottom-0 w-20 pointer-events-none"
          style={{
            left: `${width - 5}%`,
            background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent)",
            transition: "left 2s ease-out",
          }}
        />
      </div>
      <div className="flex justify-between items-center mt-2">
        <span className="text-gold-500 font-body text-sm font-semibold">{PERCENT}% reached</span>
        <span className="text-cream/30 font-body text-xs">{formatGBP(GOAL - RAISED)} remaining</span>
      </div>
    </div>
  );
}

export function BuildVisionSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const inView = useInView(containerRef, { once: true, margin: "-100px" });

  return (
    <section id="vision" className="relative py-32 overflow-hidden" style={{ background: "#0d2818" }}>
      <IslamicPatternBg opacity={0.025} />

      <div className="max-w-7xl mx-auto px-6">
        {/* Section header */}
        <motion.div
          ref={containerRef}
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="w-12 h-px bg-gold-500/40" />
            <span className="text-gold-500/60 text-xs tracking-[0.4em] uppercase font-body">
              The Build Appeal
            </span>
            <div className="w-12 h-px bg-gold-500/40" />
          </div>
          <h2
            className="font-display font-light text-cream mb-6"
            style={{ fontSize: "clamp(2.5rem, 6vw, 5rem)", letterSpacing: "-0.02em" }}
          >
            A New Home For{" "}
            <span className="italic gold-text">Our Community</span>
          </h2>
          <p className="max-w-2xl mx-auto text-cream/50 font-body leading-relaxed" style={{ fontSize: "1.1rem" }}>
            After years of faithful service, we are ready to build a masjid that truly honours our
            faith, reflects our ambition, and serves the next hundred years of Crawley&apos;s Muslim
            community.
          </p>
        </motion.div>

        {/* Feature cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
          {features.map((feat, i) => (
            <motion.div
              key={feat.title}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.15 * i }}
              className="relative p-8 rounded-sm border border-gold-500/10 hover:border-gold-500/25 transition-all duration-500 group"
              style={{ background: "rgba(255,255,255,0.02)" }}
            >
              <div className="absolute top-0 left-0 w-6 h-6 border-t border-l border-gold-500/30 group-hover:border-gold-500/60 transition-colors" />
              <div className="absolute bottom-0 right-0 w-6 h-6 border-b border-r border-gold-500/30 group-hover:border-gold-500/60 transition-colors" />

              <div
                className="w-14 h-14 rounded-sm flex items-center justify-center mb-6"
                style={{ background: "rgba(201,168,76,0.08)", border: "1px solid rgba(201,168,76,0.15)" }}
              >
                <feat.icon size={24} className="text-gold-500" />
              </div>

              <h3 className="font-display text-xl text-cream/90 font-medium mb-3 leading-snug">
                {feat.title}
              </h3>
              <p className="text-cream/40 font-body text-sm leading-relaxed">{feat.body}</p>
            </motion.div>
          ))}
        </div>

        <IslamicDivider className="mb-20" />

        {/* Fundraising progress */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="max-w-3xl mx-auto"
        >
          <div className="text-center mb-10">
            <h3
              className="font-display font-light text-cream mb-2"
              style={{ fontSize: "clamp(1.6rem, 3vw, 2.5rem)" }}
            >
              £2,000,000 Build Appeal
            </h3>
            <p
              className="text-cream/40 font-body text-sm tracking-wider uppercase"
              style={{ letterSpacing: "0.2em" }}
            >
              Phase One Capital Campaign
            </p>
          </div>

          <div
            className="p-8 md:p-12 border border-gold-500/10 rounded-sm"
            style={{ background: "rgba(201,168,76,0.03)" }}
          >
            <ProgressBar />
          </div>

          <p
            className="text-center text-cream/35 font-body text-sm mt-6 italic font-display"
            style={{ fontSize: "1rem" }}
          >
            &ldquo;Every pound brings this dream closer.&rdquo;
          </p>
        </motion.div>
      </div>
    </section>
  );
}
