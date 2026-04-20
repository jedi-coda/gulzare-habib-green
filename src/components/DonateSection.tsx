"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { IslamicPatternBg, IslamicDivider } from "./IslamicPattern";
import { Heart, Star, Crown, ExternalLink, CreditCard, Building } from "lucide-react";

const tiers = [
  {
    icon: Heart,
    arabic: "\u0635\u062F\u0642\u0629 \u062C\u0627\u0631\u064A\u0629",
    name: "Sadaqah Jariyah",
    amount: "\u00a3100",
    tagline: "A continuous act of charity",
    description:
      "Your sadaqah jariyah flows continuously \u2014 every prayer made in this mosque carries your name in its foundation. A gift that outlives us all.",
    highlight: false,
  },
  {
    icon: Star,
    arabic: "\u0627\u0633\u0645\u0643 \u0639\u0644\u0649 \u0637\u0648\u0628\u0629",
    name: "Name a Brick",
    amount: "\u00a3500",
    tagline: "Be part of the foundation forever",
    description:
      "Your name will be permanently recorded in the mosque\u2019s founding register \u2014 etched into the history of this building and the community it serves.",
    highlight: true,
  },
  {
    icon: Crown,
    arabic: "\u0631\u0627\u0639\u064A \u0627\u0644\u0628\u0646\u0627\u0621",
    name: "Patron of the Build",
    amount: "\u00a31,000+",
    tagline: "Your legacy in this world and the next",
    description:
      "The highest tier of giving. Patrons receive a dedicated acknowledgement in the mosque and become a named part of this generational project.",
    highlight: false,
  },
];

export function DonateSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [giftAid, setGiftAid] = useState(false);

  return (
    <section
      id="donate"
      className="relative py-32 overflow-hidden"
      style={{ background: "linear-gradient(180deg, #0f2d1a 0%, #0d2818 100%)" }}
    >
      <IslamicPatternBg opacity={0.03} />

      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 70% 50% at 50% 30%, rgba(201,168,76,0.05) 0%, transparent 70%)",
        }}
        aria-hidden="true"
      />

      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-6"
        >
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="w-12 h-px bg-gold-500/40" />
            <span className="text-gold-500/60 text-xs tracking-[0.4em] uppercase font-body">
              Build Appeal
            </span>
            <div className="w-12 h-px bg-gold-500/40" />
          </div>
          <h2
            className="font-display font-light text-cream mb-4"
            style={{ fontSize: "clamp(2.2rem, 5vw, 4.5rem)", letterSpacing: "-0.02em" }}
          >
            Build a Mosque.
            <br className="hidden md:block" />
            Earn a Palace in{" "}
            <span className="italic gold-text">Jannah.</span>
          </h2>

          {/* Gift Aid banner */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="inline-flex items-center gap-3 mt-6 px-5 py-3 border border-gold-500/20 rounded-sm"
            style={{ background: "rgba(201,168,76,0.05)" }}
          >
            <svg width="20" height="16" viewBox="0 0 40 30" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              <rect width="40" height="30" rx="3" fill="#012169" />
              <path d="M0 0 L40 30 M40 0 L0 30" stroke="white" strokeWidth="4" />
              <path d="M0 0 L40 30 M40 0 L0 30" stroke="#C8102E" strokeWidth="2.5" />
              <path d="M20 0 L20 30 M0 15 L40 15" stroke="white" strokeWidth="6" />
              <path d="M20 0 L20 30 M0 15 L40 15" stroke="#C8102E" strokeWidth="3.5" />
            </svg>
            <p className="text-cream/60 font-body text-sm">
              <span className="text-gold-400 font-semibold">UK Registered Charity</span> — your donation qualifies for{" "}
              <span className="text-gold-400 font-semibold">Gift Aid</span>, increasing its value by 25% at no cost to you.
            </p>
          </motion.div>
        </motion.div>

        <IslamicDivider className="my-16" />

        {/* Tiers */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {tiers.map((tier, i) => (
            <motion.div
              key={tier.name}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.1 * i }}
              className="donation-card relative flex flex-col p-8 border rounded-sm"
              style={{
                borderColor: tier.highlight ? "rgba(201,168,76,0.4)" : "rgba(45,106,79,0.3)",
                background: tier.highlight
                  ? "linear-gradient(135deg, rgba(201,168,76,0.08) 0%, rgba(201,168,76,0.03) 100%)"
                  : "rgba(255,255,255,0.015)",
              }}
            >
              {tier.highlight && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span
                    className="text-xs font-bold px-4 py-1 uppercase tracking-widest rounded-sm"
                    style={{ background: "#c9a84c", color: "#0d2818", letterSpacing: "0.15em" }}
                  >
                    Most Popular
                  </span>
                </div>
              )}

              <div className="absolute top-0 right-0 w-8 h-8 border-t border-r border-gold-500/20" />

              <p
                className="font-arabic text-gold-500/40 mb-4"
                style={{ fontSize: "1.1rem", direction: "rtl" }}
              >
                {tier.arabic}
              </p>

              <div
                className="w-12 h-12 rounded-sm flex items-center justify-center mb-5"
                style={{
                  background: tier.highlight ? "rgba(201,168,76,0.15)" : "rgba(45,106,79,0.15)",
                  border: `1px solid ${tier.highlight ? "rgba(201,168,76,0.3)" : "rgba(45,106,79,0.3)"}`,
                }}
              >
                <tier.icon size={20} className={tier.highlight ? "text-gold-400" : "text-gold-500/60"} />
              </div>

              <span
                className="font-display text-3xl md:text-4xl font-light mb-1"
                style={{ color: tier.highlight ? "#e8d08a" : "#c9a84c" }}
              >
                {tier.amount}
              </span>
              <h3 className="font-display text-xl text-cream/90 font-medium mb-1">{tier.name}</h3>
              <p className="text-gold-500/60 font-body text-xs tracking-wider italic mb-4">
                &ldquo;{tier.tagline}&rdquo;
              </p>
              <p className="text-cream/35 font-body text-sm leading-relaxed flex-1">{tier.description}</p>

              <a
                href="#"
                className="mt-6 w-full flex items-center justify-center gap-2 py-3 text-sm font-semibold tracking-wider uppercase transition-all duration-300 rounded-sm"
                style={
                  tier.highlight
                    ? { background: "#c9a84c", color: "#0d2818", letterSpacing: "0.12em" }
                    : {
                        border: "1px solid rgba(45,106,79,0.4)",
                        color: "rgba(201,168,76,0.7)",
                        letterSpacing: "0.12em",
                      }
                }
              >
                Donate {tier.amount}
              </a>
            </motion.div>
          ))}
        </div>

        {/* Main CTA block */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="max-w-2xl mx-auto text-center"
        >
          {/* Gift Aid checkbox */}
          <div className="flex items-start gap-3 justify-center mb-8">
            <button
              onClick={() => setGiftAid(!giftAid)}
              className="flex-shrink-0 w-5 h-5 border rounded-sm mt-0.5 flex items-center justify-center transition-all duration-300"
              style={{
                background: giftAid ? "#c9a84c" : "transparent",
                borderColor: giftAid ? "#c9a84c" : "rgba(201,168,76,0.4)",
              }}
              aria-checked={giftAid}
              role="checkbox"
            >
              {giftAid && (
                <svg width="10" height="8" viewBox="0 0 10 8" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M1 4L3.5 6.5L9 1" stroke="#0d2818" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              )}
            </button>
            <p className="text-cream/45 font-body text-sm text-left leading-relaxed">
              I am a UK taxpayer and I want to Gift Aid my donation. I understand that if I pay less
              Income Tax and/or Capital Gains Tax than the amount of Gift Aid claimed on all my
              donations it is my responsibility to pay any difference.
            </p>
          </div>

          {/* Primary button */}
          <a
            href="#"
            className="group relative w-full flex items-center justify-center gap-3 py-5 font-bold tracking-widest uppercase text-sm transition-all duration-300 mb-4 overflow-hidden"
            style={{ background: "#c9a84c", color: "#0d2818", letterSpacing: "0.18em" }}
          >
            <span className="relative z-10 flex items-center gap-2">
              <ExternalLink size={16} />
              Donate via LaunchGood
            </span>
            <div className="absolute inset-0 bg-gold-300 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
          </a>

          {/* Secondary options */}
          <div className="grid grid-cols-2 gap-3 mb-8">
            <a
              href="#"
              className="flex items-center justify-center gap-2 py-3 font-body text-xs tracking-wider uppercase transition-all duration-300"
              style={{ border: "1px solid rgba(45,106,79,0.35)", color: "rgba(201,168,76,0.55)", letterSpacing: "0.12em" }}
            >
              <CreditCard size={14} />
              Direct Debit
            </a>
            <a
              href="#"
              className="flex items-center justify-center gap-2 py-3 font-body text-xs tracking-wider uppercase transition-all duration-300"
              style={{ border: "1px solid rgba(45,106,79,0.35)", color: "rgba(201,168,76,0.55)", letterSpacing: "0.12em" }}
            >
              <Building size={14} />
              Bank Transfer
            </a>
          </div>

          <p className="text-cream/20 font-body text-xs tracking-wider" style={{ letterSpacing: "0.12em" }}>
            Registered Charity No: 1151594 · All donations are processed securely
          </p>
        </motion.div>
      </div>
    </section>
  );
}
