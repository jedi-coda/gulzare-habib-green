"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { IslamicPatternBg } from "./IslamicPattern";
import { MapPin, Mail, Phone, Send, Globe, Hash } from "lucide-react";

export function ContactSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  const infoItems = [
    {
      icon: MapPin,
      label: "Address",
      content: (
        <>
          Gulzare Habib Masjid &amp; Islamic Centre<br />
          1-2 Pegler Way<br />
          Crawley, RH11 7AG<br />
          West Sussex, United Kingdom
        </>
      ),
    },
    {
      icon: Phone,
      label: "Phone",
      content: <a href="tel:07846683295" className="hover:text-gold-400 transition-colors">07846 683295</a>,
    },
    {
      icon: Mail,
      label: "Email",
      content: (
        <a href="mailto:info@crawleycentralmosque.co.uk" className="hover:text-gold-400 transition-colors break-all">
          info@crawleycentralmosque.co.uk
        </a>
      ),
    },
    {
      icon: Globe,
      label: "Website",
      content: (
        <span>www.crawleycentralmosque.co.uk</span>
      ),
    },
    {
      icon: Hash,
      label: "Registered Charity",
      content: <span>No. 1151594</span>,
    },
  ];

  return (
    <section
      id="contact"
      className="relative py-32 overflow-hidden"
      style={{ background: "#0a1f10" }}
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
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="w-12 h-px bg-gold-500/40" />
            <span className="text-gold-500/60 text-xs tracking-[0.4em] uppercase font-body">Get in Touch</span>
            <div className="w-12 h-px bg-gold-500/40" />
          </div>
          <h2
            className="font-display font-light text-cream"
            style={{ fontSize: "clamp(2.5rem, 5vw, 4.5rem)", letterSpacing: "-0.02em" }}
          >
            Come and <span className="italic gold-text">Visit Us</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Info column */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <div className="space-y-7 mb-12">
              {infoItems.map((item) => (
                <div key={item.label} className="flex items-start gap-4">
                  <div
                    className="w-10 h-10 rounded-sm flex items-center justify-center flex-shrink-0 mt-1"
                    style={{ background: "rgba(201,168,76,0.08)", border: "1px solid rgba(201,168,76,0.15)" }}
                  >
                    <item.icon size={16} className="text-gold-500" />
                  </div>
                  <div>
                    <h3 className="font-display text-base text-cream/80 font-medium mb-1">{item.label}</h3>
                    <p className="text-cream/40 font-body text-sm leading-relaxed">{item.content}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Social links */}
            <div>
              <p
                className="text-cream/30 font-body text-xs tracking-widest uppercase mb-4"
                style={{ letterSpacing: "0.2em" }}
              >
                Follow Us
              </p>
              <div className="flex items-center gap-4">
                {[
                  { label: "Facebook", path: "M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" },
                  { label: "Instagram", path: "M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37zM17.5 6.5h.01M2 2h20v20H2z" },
                  { label: "Twitter/X", path: "M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z" },
                  { label: "YouTube", path: "M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 0 0-1.95 1.96A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58A2.78 2.78 0 0 0 3.41 19.6C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.95A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58zM9.75 15.02l.01-6.04L15.5 12l-5.75 3.02z" },
                ].map((social) => (
                  <a
                    key={social.label}
                    href="#"
                    aria-label={social.label}
                    className="w-10 h-10 flex items-center justify-center transition-all duration-300 rounded-sm"
                    style={{ border: "1px solid rgba(45,106,79,0.3)", color: "rgba(201,168,76,0.4)" }}
                  >
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d={social.path} />
                    </svg>
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Contact form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            {submitted ? (
              <div
                className="flex flex-col items-center justify-center h-full py-16 border border-gold-500/15 rounded-sm text-center"
                style={{ background: "rgba(201,168,76,0.03)" }}
              >
                <div className="text-gold-500 mb-4">
                  <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="20" cy="20" r="18" stroke="#c9a84c" strokeWidth="1.5" />
                    <path d="M12 20L18 26L28 14" stroke="#c9a84c" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <h3 className="font-display text-2xl text-cream/80 mb-2">JazakAllah Khair</h3>
                <p className="text-cream/40 font-body text-sm">
                  Your message has been received. We&apos;ll be in touch soon.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label
                    className="block text-cream/40 font-body text-xs tracking-widest uppercase mb-2"
                    style={{ letterSpacing: "0.15em" }}
                  >
                    Full Name
                  </label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full bg-transparent outline-none text-cream/80 font-body text-sm px-4 py-3 transition-colors duration-300 rounded-sm"
                    style={{ border: "1px solid rgba(45,106,79,0.3)" }}
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label
                    className="block text-cream/40 font-body text-xs tracking-widest uppercase mb-2"
                    style={{ letterSpacing: "0.15em" }}
                  >
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full bg-transparent outline-none text-cream/80 font-body text-sm px-4 py-3 transition-colors duration-300 rounded-sm"
                    style={{ border: "1px solid rgba(45,106,79,0.3)" }}
                    placeholder="your@email.com"
                  />
                </div>
                <div>
                  <label
                    className="block text-cream/40 font-body text-xs tracking-widest uppercase mb-2"
                    style={{ letterSpacing: "0.15em" }}
                  >
                    Message
                  </label>
                  <textarea
                    required
                    rows={5}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full bg-transparent outline-none text-cream/80 font-body text-sm px-4 py-3 transition-colors duration-300 resize-none rounded-sm"
                    style={{ border: "1px solid rgba(45,106,79,0.3)" }}
                    placeholder="Your enquiry\u2026"
                  />
                </div>
                <button
                  type="submit"
                  className="group w-full flex items-center justify-center gap-2 py-4 bg-transparent font-body text-sm tracking-widest uppercase transition-all duration-300"
                  style={{
                    border: "1px solid rgba(45,106,79,0.4)",
                    color: "rgba(201,168,76,0.7)",
                    letterSpacing: "0.15em",
                  }}
                >
                  <Send size={14} />
                  Send Message
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
