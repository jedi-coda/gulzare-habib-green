"use client";

import { useEffect, useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { IslamicPatternBg } from "./IslamicPattern";
import { Clock, Sunrise, Sun, CloudSun, Sunset, Moon } from "lucide-react";

interface PrayerTime {
  name: string;
  displayName: string;
  time: string;
  icon: React.ElementType;
}

interface AladhanTimings {
  Fajr: string;
  Sunrise: string;
  Dhuhr: string;
  Asr: string;
  Maghrib: string;
  Isha: string;
}

interface AladhanDate {
  readable: string;
  hijri: {
    date: string;
    day: string;
    month: { en: string };
    year: string;
  };
  gregorian: {
    date: string;
    day: string;
    month: { en: string };
    year: string;
  };
}

interface AladhanResponse {
  data: {
    timings: AladhanTimings;
    date: AladhanDate;
  };
}

function to12Hour(time24: string): string {
  if (!time24) return "";
  const [h, m] = time24.split(":").map(Number);
  const ampm = h >= 12 ? "PM" : "AM";
  const hour = h % 12 || 12;
  return `${hour}:${String(m).padStart(2, "0")} ${ampm}`;
}

function toMinutes(time24: string): number {
  const [h, m] = time24.split(":").map(Number);
  return h * 60 + m;
}

export function PrayerTimesSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const [prayers, setPrayers] = useState<PrayerTime[]>([]);
  const [gregDate, setGregDate] = useState("");
  const [hijriDate, setHijriDate] = useState("");
  const [nextPrayer, setNextPrayer] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    async function fetchPrayers() {
      try {
        const res = await fetch(
          "https://api.aladhan.com/v1/timingsByCity?city=Crawley&country=GB&method=2"
        );
        if (!res.ok) throw new Error("Failed to fetch");
        const json: AladhanResponse = await res.json();
        const t = json.data.timings;
        const d = json.data.date;

        const prayerList: PrayerTime[] = [
          { name: "Fajr", displayName: "Fajr", time: to12Hour(t.Fajr), icon: Sunrise },
          { name: "Sunrise", displayName: "Sunrise", time: to12Hour(t.Sunrise), icon: Sun },
          { name: "Dhuhr", displayName: "Dhuhr", time: to12Hour(t.Dhuhr), icon: CloudSun },
          { name: "Asr", displayName: "Asr", time: to12Hour(t.Asr), icon: CloudSun },
          { name: "Maghrib", displayName: "Maghrib", time: to12Hour(t.Maghrib), icon: Sunset },
          { name: "Isha", displayName: "Isha", time: to12Hour(t.Isha), icon: Moon },
        ];

        const now = new Date();
        const currentMins = now.getHours() * 60 + now.getMinutes();
        const timings24 = [t.Fajr, t.Sunrise, t.Dhuhr, t.Asr, t.Maghrib, t.Isha];
        const names = ["Fajr", "Sunrise", "Dhuhr", "Asr", "Maghrib", "Isha"];
        let next = "Fajr";
        for (let i = 0; i < timings24.length; i++) {
          if (currentMins < toMinutes(timings24[i])) {
            next = names[i];
            break;
          }
        }
        setNextPrayer(next);
        setPrayers(prayerList);
        setGregDate(d.readable || `${d.gregorian.day} ${d.gregorian.month.en} ${d.gregorian.year}`);
        setHijriDate(`${d.hijri.day} ${d.hijri.month.en} ${d.hijri.year} AH`);
        setLoading(false);
      } catch {
        setError(true);
        setLoading(false);
        setPrayers([
          { name: "Fajr", displayName: "Fajr", time: "\u2014", icon: Sunrise },
          { name: "Sunrise", displayName: "Sunrise", time: "\u2014", icon: Sun },
          { name: "Dhuhr", displayName: "Dhuhr", time: "\u2014", icon: CloudSun },
          { name: "Asr", displayName: "Asr", time: "\u2014", icon: CloudSun },
          { name: "Maghrib", displayName: "Maghrib", time: "\u2014", icon: Sunset },
          { name: "Isha", displayName: "Isha", time: "\u2014", icon: Moon },
        ]);
      }
    }
    fetchPrayers();
  }, []);

  const jumuah: PrayerTime = {
    name: "Jumuah",
    displayName: "Jumu\u2019ah",
    time: "1:15 PM",
    icon: Clock,
  };

  return (
    <section
      id="prayer-times"
      className="relative py-32 overflow-hidden"
      style={{ background: "#0a1f10" }}
    >
      <IslamicPatternBg opacity={0.035} />

      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: "linear-gradient(90deg, transparent, rgba(201,168,76,0.3), transparent)" }}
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
            <span className="text-gold-500/60 text-xs tracking-[0.4em] uppercase font-body">Salah</span>
            <div className="w-12 h-px bg-gold-500/40" />
          </div>
          <h2
            className="font-display font-light text-cream mb-4"
            style={{ fontSize: "clamp(2.5rem, 5vw, 4.5rem)", letterSpacing: "-0.02em" }}
          >
            Prayer <span className="italic gold-text">Times</span>
          </h2>

          {!loading && !error && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-3 mt-4"
            >
              <span className="text-cream/60 font-body text-sm">{gregDate}</span>
              <span className="text-gold-500/30 hidden sm:inline">·</span>
              <span className="text-gold-500/60 font-arabic text-sm" style={{ direction: "rtl" }}>
                {hijriDate}
              </span>
            </motion.div>
          )}
          {loading && (
            <p className="text-cream/30 font-body text-sm mt-4">Loading prayer times\u2026</p>
          )}
          {error && (
            <p className="text-cream/30 font-body text-sm mt-4">Prayer times temporarily unavailable</p>
          )}
        </motion.div>

        {/* Prayer grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-7 gap-3 mb-6">
          {prayers.map((prayer, i) => {
            const isNext = prayer.name === nextPrayer;
            return (
              <motion.div
                key={prayer.name}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.05 * i }}
                className="relative flex flex-col items-center p-5 rounded-sm border transition-all duration-500"
                style={{
                  borderColor: isNext ? "rgba(45,106,79,0.7)" : "rgba(45,106,79,0.2)",
                  background: isNext ? "rgba(45,106,79,0.1)" : "rgba(255,255,255,0.015)",
                  boxShadow: isNext ? "0 0 30px rgba(201,168,76,0.08)" : "none",
                }}
              >
                {isNext && (
                  <div className="absolute -top-2.5 left-1/2 -translate-x-1/2">
                    <span
                      className="text-xs px-2 py-0.5 tracking-wider uppercase font-semibold rounded-sm whitespace-nowrap"
                      style={{
                        background: "#c9a84c",
                        color: "#0d2818",
                        fontSize: "0.6rem",
                        letterSpacing: "0.1em",
                      }}
                    >
                      Next
                    </span>
                  </div>
                )}
                <prayer.icon
                  size={20}
                  className={`mb-3 ${isNext ? "text-gold-400" : "text-gold-500/40"}`}
                />
                <span
                  className={`font-body text-xs tracking-widest uppercase mb-2 ${isNext ? "text-gold-400/80" : "text-cream/30"}`}
                  style={{ letterSpacing: "0.15em" }}
                >
                  {prayer.displayName}
                </span>
                <span className={`font-display text-xl font-medium ${isNext ? "text-gold-300" : "text-cream/70"}`}>
                  {prayer.time}
                </span>
              </motion.div>
            );
          })}

          {/* Jumuah */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.35 }}
            className="relative flex flex-col items-center p-5 rounded-sm col-span-2 md:col-span-1"
            style={{ background: "rgba(45,106,79,0.06)", border: "1px solid rgba(45,106,79,0.3)" }}
          >
            <div className="absolute -top-2.5 left-1/2 -translate-x-1/2">
              <span
                className="text-xs px-2 py-0.5 tracking-wider uppercase font-semibold rounded-sm whitespace-nowrap"
                style={{
                  border: "1px solid rgba(201,168,76,0.4)",
                  color: "#c9a84c",
                  fontSize: "0.6rem",
                  letterSpacing: "0.1em",
                }}
              >
                Friday
              </span>
            </div>
            <jumuah.icon size={20} className="text-gold-500/50 mb-3" />
            <span
              className="font-body text-xs tracking-widest uppercase mb-2 text-cream/30"
              style={{ letterSpacing: "0.15em" }}
            >
              {jumuah.displayName}
            </span>
            <span className="font-display text-xl font-medium text-cream/70">{jumuah.time}</span>
          </motion.div>
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-center text-cream/25 font-body text-xs tracking-wider"
          style={{ letterSpacing: "0.1em" }}
        >
          Prayer times are calculated for Crawley, West Sussex using the ISNA method. Times may vary slightly.
        </motion.p>
      </div>
    </section>
  );
}
