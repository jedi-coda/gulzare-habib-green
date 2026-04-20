"use client";

import { Logo } from "./Logo";
import { IslamicPatternBg, GeometricBorderTop } from "./IslamicPattern";

export function Footer() {
  return (
    <footer
      className="relative overflow-hidden"
      style={{ background: "#0a1f10" }}
    >
      <GeometricBorderTop />
      <IslamicPatternBg opacity={0.04} />

      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">

          {/* Brand col */}
          <div className="lg:col-span-1">
            <Logo size="md" className="mb-4" />
            <p className="text-cream/30 font-body text-sm leading-relaxed mt-4">
              Serving the Muslim community of Crawley and West Sussex since 2013.
              A place of prayer, learning, and community.
            </p>
            <p className="text-cream/20 font-body text-xs mt-3" style={{ letterSpacing: "0.05em" }}>
              Registered Charity No: 1151594
            </p>
          </div>

          {/* Contact details */}
          <div className="lg:col-span-1">
            <h3
              className="text-gold-500/60 font-body text-xs tracking-[0.3em] uppercase mb-5"
              style={{ letterSpacing: "0.25em" }}
            >
              Find Us
            </h3>
            <div className="space-y-3 text-cream/35 font-body text-sm leading-relaxed">
              <p>
                <span className="text-gold-500/50 block text-xs uppercase tracking-wider mb-0.5" style={{ letterSpacing: "0.15em" }}>
                  Full Name
                </span>
                Gulzare Habib Masjid &amp; Islamic Centre
              </p>
              <p>
                <span className="text-gold-500/50 block text-xs uppercase tracking-wider mb-0.5" style={{ letterSpacing: "0.15em" }}>
                  Address
                </span>
                1-2 Pegler Way, Crawley<br />
                RH11 7AG, West Sussex
              </p>
              <p>
                <span className="text-gold-500/50 block text-xs uppercase tracking-wider mb-0.5" style={{ letterSpacing: "0.15em" }}>
                  Phone
                </span>
                <a href="tel:07846683295" className="hover:text-gold-500 transition-colors">
                  07846 683295
                </a>
              </p>
              <p>
                <span className="text-gold-500/50 block text-xs uppercase tracking-wider mb-0.5" style={{ letterSpacing: "0.15em" }}>
                  Website
                </span>
                www.crawleycentralmosque.co.uk
              </p>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h3
              className="text-gold-500/60 font-body text-xs tracking-[0.3em] uppercase mb-5"
              style={{ letterSpacing: "0.25em" }}
            >
              Navigation
            </h3>
            <ul className="space-y-3">
              {[
                { label: "Our Vision", href: "#vision" },
                { label: "Our Story", href: "#story" },
                { label: "Prayer Times", href: "#prayer-times" },
                { label: "Donate", href: "#donate" },
                { label: "Contact", href: "#contact" },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-cream/30 hover:text-gold-500 font-body text-sm transition-colors duration-300"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Build appeal col */}
          <div>
            <h3
              className="text-gold-500/60 font-body text-xs tracking-[0.3em] uppercase mb-5"
              style={{ letterSpacing: "0.25em" }}
            >
              The Build Appeal
            </h3>
            <p className="text-cream/30 font-body text-sm leading-relaxed mb-4">
              Help us build a new 4-storey masjid with underground parking and a children&apos;s
              community centre in the heart of Crawley.
            </p>
            <a
              href="#donate"
              className="inline-flex items-center gap-2 text-gold-500 hover:text-gold-400 font-body text-sm tracking-wider uppercase transition-colors duration-300"
              style={{ letterSpacing: "0.15em" }}
            >
              Donate to the Appeal →
            </a>
          </div>
        </div>

        {/* Divider */}
        <div
          className="h-px mb-8"
          style={{ background: "linear-gradient(90deg, transparent, rgba(201,168,76,0.12), transparent)" }}
        />

        {/* Bottom row */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-cream/20 font-body text-xs">
            © {new Date().getFullYear()} Gulzare Habib Masjid &amp; Islamic Centre. All rights reserved.
          </p>

          {/* Arabic verse */}
          <p
            className="font-arabic text-gold-500/20"
            style={{ fontSize: "0.85rem", direction: "rtl" }}
          >
            إِنَّمَا يَعْمُرُ مَسَاجِدَ اللَّهِ مَنْ آمَنَ بِاللَّهِ
          </p>

          <div className="flex items-center gap-2 text-cream/20 font-body text-xs">
            <span>Registered Charity No: 1151594</span>
            <span>·</span>
            <a href="#" className="hover:text-cream/40 transition-colors">Privacy Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
