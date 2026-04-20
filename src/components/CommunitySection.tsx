"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { IslamicPatternBg, IslamicDivider } from "./IslamicPattern";

// Replace with real images when received from client
const cards = [
  {
    emoji: "\uD83D\uDD4C", // 🕌
    title: "Friday Prayers",
    description: "The congregation gathers every week in worship and brotherhood",
  },
  {
    emoji: "\uD83D\uDCD6", // 📖
    title: "Children\u2019s Quran Classes",
    description: "Nurturing the next generation in faith and knowledge",
  },
  {
    emoji: "\uD83D\uDC65", // 👥
    title: "Community Gatherings",
    description: "Celebrations, commemorations and coming together",
  },
  {
    emoji: "\uD83C\uDF0D", // 🌍
    title: "Open to All",
    description: "Welcoming visitors and reverts from across the world",
  },
  {
    emoji: "\uD83C\uDF93", // 🎓
    title: "Adult Education",
    description: "Lifelong learning \u2014 Quran, Arabic and Islamic studies for all ages",
  },
  {
    emoji: "\uD83E\uDD32", // 🤲
    title: "Special Events",
    description: "Mawlid, Eid, and community milestones celebrated together",
  },
];

export function CommunitySection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      className="relative py-32 overflow-hidden"
      style={{ background: "#0f2d1a" }}
    >
      <IslamicPatternBg opacity={0.03} />

      {/* Top gold divider line */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: "linear-gradient(90deg, transparent, rgba(201,168,76,0.25), transparent)" }}
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span
            className="text-gold-500/60 text-xs tracking-[0.4em] uppercase font-body block mb-6"
            style={{ letterSpacing: "0.4em" }}
          >
            Our Community
          </span>
          <h2
            className="font-display font-light text-cream mb-5"
            style={{ fontSize: "clamp(2.2rem, 5vw, 4.2rem)", letterSpacing: "-0.02em" }}
          >
            A Place of Worship, Learning{" "}
            <span className="italic gold-text">&amp; Belonging</span>
          </h2>
          <p
            className="max-w-xl mx-auto text-cream/45 font-body leading-relaxed"
            style={{ fontSize: "1rem" }}
          >
            For over a decade, Gulzare Habib has been the spiritual and social heart of
            Crawley&apos;s Muslim community.
          </p>
        </motion.div>

        {/* Card grid — replace with real images when received from client */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-16">
          {cards.map((card, i) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 * i }}
              className="community-card flex flex-col items-center justify-center text-center p-8 rounded-lg border border-gold-500/15"
              style={{
                background: "linear-gradient(160deg, #1a4a2e 0%, #0d2818 100%)",
                minHeight: "220px",
              }}
            >
              <span style={{ fontSize: "2.5rem", color: "#c9a84c", lineHeight: 1, marginBottom: "16px" }}>
                {card.emoji}
              </span>
              <h3
                className="font-display text-cream font-medium mb-2"
                style={{ fontSize: "1.2rem" }}
              >
                {card.title}
              </h3>
              <p className="text-cream/70 font-body leading-relaxed" style={{ fontSize: "0.85rem" }}>
                {card.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Bottom divider + CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="text-center"
        >
          <IslamicDivider className="mb-10" />

          <p
            className="font-display italic text-cream/60 mb-8 max-w-xl mx-auto"
            style={{ fontSize: "1.15rem", lineHeight: 1.7 }}
          >
            &ldquo;These moments are why we need a space truly worthy of our community.&rdquo;
          </p>

          <a
            href="#donate"
            className="inline-flex items-center gap-2 px-8 py-4 bg-gold-500 hover:bg-gold-400 font-semibold tracking-widest uppercase text-sm transition-all duration-300"
            style={{ letterSpacing: "0.15em", color: "#0d2818" }}
          >
            Support the Build Appeal
          </a>
        </motion.div>
      </div>
    </section>
  );
}
