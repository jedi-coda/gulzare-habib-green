"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { IslamicPatternBg } from "./IslamicPattern";

interface Announcement {
  title: string;
  body: string;
  date: string;
  tag: string;
}

const announcements: Announcement[] = [
  {
    title: "Jumu\u2019ah Prayer",
    body: "Every Friday at 1:15 PM. Gates open from 12:45 PM. All welcome.",
    date: "Every Friday",
    tag: "Weekly",
  },
  {
    title: "Quran Classes",
    body: "Children\u2019s classes Monday to Friday after Asr. Adults on Saturdays. Contact the masjid to enrol.",
    date: "Mon\u2013Sat",
    tag: "Education",
  },
  {
    title: "Build Appeal Update",
    body: "Alhamdulillah \u2014 we have raised \u00a3462,000 of our \u00a32,000,000 goal. Donate today and earn your sadaqah jariyah.",
    date: "Ongoing",
    tag: "Appeal",
  },
];

export function AnnouncementsSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      className="relative py-20 overflow-hidden"
      style={{ background: "#0f2d1a" }}
    >
      <IslamicPatternBg opacity={0.025} />

      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: "linear-gradient(90deg, transparent, rgba(201,168,76,0.2), transparent)" }}
        aria-hidden="true"
      />

      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <span
            className="text-gold-500/60 text-xs tracking-[0.4em] uppercase font-body block mb-3"
            style={{ letterSpacing: "0.35em" }}
          >
            Announcements
          </span>
          <h2
            className="font-display font-light text-cream"
            style={{ fontSize: "clamp(2rem, 4vw, 3.2rem)", letterSpacing: "-0.01em" }}
          >
            Latest from the <span className="italic gold-text">Masjid</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {announcements.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 * i }}
              className="relative flex flex-col p-6 rounded-sm"
              style={{
                background: "rgba(255,255,255,0.02)",
                borderLeft: "4px solid #c9a84c",
                border: "1px solid rgba(201,168,76,0.12)",
                borderLeftWidth: "4px",
                borderLeftColor: "#c9a84c",
              }}
            >
              {/* Tag + date row */}
              <div className="flex items-center justify-between mb-4">
                <span
                  className="text-xs font-body tracking-widest uppercase px-2 py-0.5 rounded-sm"
                  style={{
                    background: "rgba(201,168,76,0.1)",
                    color: "#c9a84c",
                    letterSpacing: "0.15em",
                    fontSize: "0.6rem",
                  }}
                >
                  {item.tag}
                </span>
                <span className="text-cream/25 font-body text-xs">{item.date}</span>
              </div>

              <h3 className="font-display text-lg text-cream/90 font-medium mb-2 leading-snug">
                {item.title}
              </h3>
              <p className="text-cream/45 font-body text-sm leading-relaxed flex-1">{item.body}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
