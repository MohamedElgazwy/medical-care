"use client";

import { motion } from "framer-motion";
import { useEffect, useState, useRef } from "react";

/* ─────────────────────────────────────────
   Counter — only starts when visible
───────────────────────────────────────── */
function Counter({ end, suffix = "", duration = 2 }) {
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);
  const ref = useRef(null);

  // Trigger animation only when element enters viewport
  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStarted(true);
          observer.disconnect(); // run once
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Count-up animation — only after intersection
  useEffect(() => {
    if (!started) return;

    let frame = 0;
    const totalFrames = duration * 60;
    const increment = end / totalFrames;

    const timer = setInterval(() => {
      frame++;
      const next = Math.floor(increment * frame);
      if (frame >= totalFrames) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(next);
      }
    }, 1000 / 60);

    return () => clearInterval(timer);
  }, [started, end, duration]);

  return (
    <span ref={ref} className="text-4xl font-bold text-blue-700">
      {count.toLocaleString("ar-EG")}
      {suffix}
    </span>
  );
}

/* ─────────────────────────────────────────
   Stats data
───────────────────────────────────────── */
const stats = [
  { label: "سنوات خبرة",       value: 10,    suffix: "+" },
  { label: "مريض تم خدمتهم",   value: 12000, suffix: "+" },
  { label: "خدمة طبية",        value: 15,    suffix: "+" },
  { label: "تغطية محافظات",    value: 8,     suffix: "+" },
];

/* ─────────────────────────────────────────
   Component
───────────────────────────────────────── */
export default function StatsCounters() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid md:grid-cols-4 grid-cols-2 gap-8 text-center"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-slate-50 rounded-xl p-6 shadow-sm hover:shadow-md transition"
            >
              <Counter end={stat.value} suffix={stat.suffix} />
              <p className="mt-3 text-gray-600 font-medium">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}