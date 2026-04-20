"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { IslamicPatternBg, IslamicDivider } from "./IslamicPattern";

const timeline = [
  {
    era: "2013",
    title: "Founded",
    description:
      "Gulzare Habib is established to serve the growing Muslim community of Crawley. Prayer begins in a modest, repurposed space — a community\u2019s first act of faith.",
  },
  {
    era: "2015",
    title: "Growth",
    description:
      "The congregation swells. Friday prayers overflow. Quran classes for children begin. The seeds of an educational tradition are planted.",
  },
  {
    era: "2018",
    title: "Community Expansion",
    description:
      "A full programme of community services emerges — welfare support, interfaith dialogue, youth work, and marriage ceremonies. The mosque becomes the heart of Muslim life in West Sussex.",
  },
  {
    era: "2022",
    title: "A Vision Takes Shape",
    description:
      "Growing demand and a changing Crawley lead community leaders to begin planning a purpose-built facility worthy of the community\u2019s ambitions.",
  },
  {
    era: "2024",
    title: "Build Appeal Launched",
    description:
      "The \u00a32,000,000 capital campaign launches. Planning secured. Construction imminent. A dream becomes a blueprint.",
  },
];

// Mosque SVG used inside the photo frame placeholder
function MosqueIcon() {
  return (
    <svg width="48" height="48" viewBox="0 0 72 72" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M22 44 C22 32 28 24 36 22 C44 24 50 32 50 44" stroke="#c9a84c" strokeWidth="2" fill="none" strokeLinecap="round" />
      <circle cx="36" cy="21" r="2.5" fill="#c9a84c" />
      <rect x="19" y="34" width="5" height="14" rx="1" fill="#c9a84c" opacity="0.7" />
      <path d="M18 34 L21.5 26 L25 34Z" fill="#c9a84c" />
      <rect x="48" y="34" width="5" height="14" rx="1" fill="#c9a84c" opacity="0.7" />
      <path d="M47 34 L50.5 26 L54 34Z" fill="#c9a84c" />
      <rect x="22" y="44" width="28" height="12" rx="1" fill="#c9a84c" opacity="0.15" stroke="#c9a84c" strokeWidth="1" />
      <line x1="16" y1="56" x2="56" y2="56" stroke="#c9a84c" strokeWidth="1.5" />
    </svg>
  );
}

export function OurStorySection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  const framesRef = useRef<HTMLDivElement>(null);
  const framesInView = useInView(framesRef, { once: true, margin: "-80px" });

  return (
    <section
      id="story"
      className="relative py-32 overflow-hidden"
      style={{ background: "linear-gradient(180deg, #0d2818 0%, #0f2d1a 100%)" }}
    >
      <IslamicPatternBg opacity={0.02} />

      <div
        className="absolute left-0 top-1/4 w-96 h-96 pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(201,168,76,0.04) 0%, transparent 70%)" }}
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-6">

        {/* ── HUMBLE BEGINNINGS BLOCK ── */}
        <div
          ref={framesRef}
          className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center mb-28"
        >
          {/* Left: stacked photo frames */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={framesInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex justify-center items-center"
            style={{ minHeight: "340px" }}
          >
            {/* Back frame — rotated +4deg */}
            <div
              className="absolute"
              style={{
                transform: "rotate(4deg) translate(18px, 10px)",
                background: "#f5efe0",
                border: "3px solid #c9a84c",
                boxShadow: "4px 6px 24px rgba(0,0,0,0.45)",
                width: "260px",
                padding: "12px 12px 40px 12px",
                borderRadius: "2px",
              }}
            >
              <div
                className="flex flex-col items-center justify-center"
                style={{ background: "#e8dfd0", height: "180px", borderRadius: "1px" }}
              >
                <MosqueIcon />
              </div>
            </div>

            {/* Front frame — rotated -2deg */}
            <div
              style={{
                transform: "rotate(-2deg)",
                background: "#f5efe0",
                border: "3px solid #c9a84c",
                boxShadow: "6px 10px 32px rgba(0,0,0,0.55)",
                width: "260px",
                padding: "12px 12px 44px 12px",
                borderRadius: "2px",
                position: "relative",
                zIndex: 1,
              }}
            >
              <div
                className="flex flex-col items-center justify-center"
                style={{ background: "#ddd5c4", height: "180px", borderRadius: "1px" }}
              >
                <MosqueIcon />
              </div>
              <p
                className="font-display italic text-center mt-3"
                style={{ color: "#5a4a30", fontSize: "0.78rem", lineHeight: 1.5 }}
              >
                Gulzare Habib — where it all began, 2013
              </p>
            </div>
          </motion.div>

          {/* Right: pull quote */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={framesInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <span
              className="text-gold-500/60 text-xs tracking-[0.4em] uppercase font-body block mb-6"
              style={{ letterSpacing: "0.3em" }}
            >
              Our Heritage
            </span>

            <p
              className="font-display italic text-cream/85 mb-8 leading-relaxed"
              style={{ fontSize: "1.4rem", lineHeight: 1.7 }}
            >
              &ldquo;What began as a small room and a handful of worshippers has grown into the
              spiritual home of an entire community. We have never forgotten where we came from —
              and we never will.&rdquo;
            </p>

            <IslamicDivider className="mb-6" />

            <p
              className="text-gold-500/60 font-body text-sm tracking-widest"
              style={{ letterSpacing: "0.2em" }}
            >
              Est. 2013 · Crawley, West Sussex
            </p>
          </motion.div>
        </div>

        {/* ── MAIN HEADER + BODY ── */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-20"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-px bg-gold-500/40" />
            <span className="text-gold-500/60 text-xs tracking-[0.4em] uppercase font-body">
              Our Story
            </span>
          </div>
          <h2
            className="font-display font-light text-cream mb-6 max-w-2xl"
            style={{ fontSize: "clamp(2.5rem, 6vw, 5rem)", letterSpacing: "-0.02em" }}
          >
            Serving Crawley&apos;s{" "}
            <span className="italic gold-text">Muslim Community</span>
          </h2>
          <p className="max-w-2xl text-cream/50 font-body leading-loose" style={{ fontSize: "1.05rem" }}>
            Gulzare Habib has served the Muslim community of Crawley since 2013. What began as a
            modest space for prayer has grown into the spiritual home of thousands of families across
            West Sussex. We have educated children, married couples, prayed over the departed, and
            welcomed converts. Now, after years of service in a building that was never built to be a
            mosque, we are ready to build something that truly reflects the beauty of our faith and
            the ambition of our community.
          </p>
        </motion.div>

        {/* ── TIMELINE ── */}
        <div className="relative mb-24">
          <div
            className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px"
            style={{ background: "linear-gradient(180deg, transparent, rgba(201,168,76,0.3), transparent)" }}
            aria-hidden="true"
          />

          <div className="space-y-12">
            {timeline.map((item, i) => {
              const isRight = i % 2 === 0;
              return (
                <motion.div
                  key={item.era}
                  initial={{ opacity: 0, x: isRight ? -30 : 30 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.7, delay: 0.1 * i }}
                  className={`relative flex items-start gap-8 ${
                    isRight ? "md:flex-row" : "md:flex-row-reverse"
                  } flex-row`}
                >
                  <div className={`flex-1 ${isRight ? "md:text-right" : "md:text-left"} pl-16 md:pl-0`}>
                    <div
                      className="inline-block p-6 border border-gold-500/10 hover:border-gold-500/20 transition-colors duration-500 rounded-sm"
                      style={{ background: "rgba(255,255,255,0.015)" }}
                    >
                      <span className="text-gold-500 font-body text-xs tracking-[0.3em] uppercase block mb-1">
                        {item.era}
                      </span>
                      <h3 className="font-display text-xl text-cream/90 font-medium mb-2">
                        {item.title}
                      </h3>
                      <p className="text-cream/40 font-body text-sm leading-relaxed max-w-sm">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  {/* Dot */}
                  <div
                    className="absolute left-6 md:left-1/2 top-6 w-3 h-3 rounded-full -translate-x-1/2 border-2 border-gold-500"
                    style={{ background: "#0d2818", boxShadow: "0 0 12px rgba(201,168,76,0.4)" }}
                  />

                  <div className="flex-1 hidden md:block" />
                </motion.div>
              );
            })}
          </div>
        </div>

        <IslamicDivider className="mb-20" />

        {/* ── HADITH QUOTE ── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="max-w-3xl mx-auto text-center"
        >
          <div
            className="relative p-10 md:p-14 border border-gold-500/15 rounded-sm"
            style={{ background: "rgba(201,168,76,0.03)" }}
          >
            <div
              className="absolute top-6 left-8 font-display text-7xl text-gold-500/10 leading-none select-none"
              aria-hidden="true"
            >
              &ldquo;
            </div>

            <p
              className="font-arabic text-gold-400/70 mb-6"
              style={{ fontSize: "clamp(1.1rem, 2.5vw, 1.6rem)", direction: "rtl", lineHeight: 2 }}
            >
              مَنْ بَنَى مَسْجِدًا لِلَّهِ بَنَى اللَّهُ لَهُ بَيْتًا فِي الْجَنَّةِ
            </p>

            <p className="text-cream/30 font-body text-sm italic mb-4">
              Man &lsquo;amara masjidan lillahi, bana Allahu lahu baytan fil-jannah
            </p>

            <p
              className="font-display text-cream/80 text-xl md:text-2xl font-light italic mb-6"
              style={{ lineHeight: 1.6 }}
            >
              &ldquo;Whoever builds a mosque for the sake of Allah, Allah will build for him a house
              in paradise.&rdquo;
            </p>

            <p
              className="text-gold-500/60 font-body text-sm tracking-widest uppercase"
              style={{ letterSpacing: "0.2em" }}
            >
              Sahih al-Bukhari &amp; Sahih Muslim
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
