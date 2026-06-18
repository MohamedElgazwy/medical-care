"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import CallButtons from "@/app/components/CallButtons";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut" },
  },
};

export default function HeroSection() {
  const { scrollY } = useScroll();
  const imageY = useTransform(scrollY, [0, 400], [0, -60]);

  return (
    <section className="pb-20 pt-10 bg-blue-50 overflow-hidden">
      {/* Tagline */}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={fadeUp}
        className="text-center mb-5 mx-2"
      >
        <span className="inline-block text-blue-700 font-bold text-3xl tracking-wide">
          نبض الحياة للرعاية المنزلية _ Nabd Alhayaat For Home Care
        </span>
      </motion.div>

      <motion.div
        initial="hidden"
        animate="visible"
        variants={fadeUp}
        className="text-center mb-10"
      >
        <span className="inline-block text-blue-700 font-semibold text-2xl tracking-wide">
          "مستشفى في بيتك"
        </span>
      </motion.div>

      {/* Hero Grid */}
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        {/* TEXT */}
        <motion.div initial="hidden" animate="visible" variants={fadeUp}>
          <h1 className="text-4xl font-bold text-gray-900 mb-6 leading-tight">
            رعاية طبية منزلية متخصصة
            <br />
            تصل إليك بسرعة وأمان.
          </h1>

          <p className="text-gray-700 text-lg mb-8 leading-relaxed">
            نوفر خدمات المستشفى في المنزل بأعلى معايير الجودة، على يد طاقم
            طبي وتمريضي محترف.
          </p>

          <CallButtons serviceName="التمريض المنزلي" />
        </motion.div>

        {/* IMAGE — Parallax */}
        <motion.div
          style={{ y: imageY }}
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <Image
            src="/images/photo1.jpg"
            alt="رعاية طبية منزلية متخصصة - نبض الحياة"
            width={600}
            height={450}
            priority
            sizes="(max-width: 768px) 100vw, 50vw"
            quality={85}
            className="rounded-2xl shadow-lg w-full h-auto"
          />
        </motion.div>
      </div>
    </section>
  );
}