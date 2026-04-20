"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Logo } from "./Logo";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "Our Vision", href: "#vision" },
  { label: "Our Story", href: "#story" },
  { label: "Prayer Times", href: "#prayer-times" },
  { label: "Donate", href: "#donate" },
  { label: "Contact", href: "#contact" },
];

export function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut", delay: 0.5 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "nav-blur border-b border-gold-500/10 py-3"
            : "bg-transparent py-5"
        }`}
        style={scrolled ? { backgroundColor: "rgba(13,40,24,0.88)" } : {}}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <a href="#hero" className="flex items-center">
            <Logo size="sm" />
          </a>

          {/* Desktop links */}
          <ul className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-sm font-body tracking-wider uppercase text-cream/60 hover:text-gold-500 transition-colors duration-300"
                  style={{ letterSpacing: "0.12em" }}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          {/* CTA */}
          <a
            href="#donate"
            className="hidden md:inline-flex items-center gap-2 px-5 py-2.5 bg-gold-500 hover:bg-gold-400 text-forest-800 text-sm font-semibold tracking-wider uppercase transition-all duration-300 rounded-sm"
            style={{ letterSpacing: "0.1em", color: "#0d2818" }}
          >
            Donate Now
          </a>

          {/* Mobile menu toggle */}
          <button
            className="md:hidden text-gold-500 p-2"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 nav-blur flex flex-col items-center justify-center gap-8"
            style={{ backgroundColor: "rgba(13,40,24,0.97)" }}
          >
            {navLinks.map((link, i) => (
              <motion.a
                key={link.href}
                href={link.href}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
                className="text-2xl font-display text-cream hover:text-gold-500 transition-colors"
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </motion.a>
            ))}
            <motion.a
              href="#donate"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: navLinks.length * 0.08 }}
              className="mt-4 px-8 py-3 bg-gold-500 font-semibold tracking-wider uppercase"
              style={{ color: "#0d2818", letterSpacing: "0.12em" }}
              onClick={() => setMobileOpen(false)}
            >
              Donate Now
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
