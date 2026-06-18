"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut" },
  },
};

const staggerContainer = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15 },
  },
};

export default function ServicesGrid({ services }) {
  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      className="grid md:grid-cols-3 gap-8"
    >
      {services.map(([slug, service]) => (
        <motion.div
          key={slug}
          variants={fadeUp}
          whileHover={{ y: -10, scale: 1.02 }}
          transition={{ type: "spring", stiffness: 200 }}
          className="bg-slate-50 rounded-xl shadow-sm hover:shadow-lg overflow-hidden"
        >
          <Image
            src={service.image}
            alt={service.title}
            width={400}
            height={250}
            loading="lazy"
            sizes="(max-width: 768px) 100vw, 33vw"
            quality={80}
            className="w-full h-48 object-cover"
          />

          <div className="p-6 text-center">
            <h3 className="text-xl font-bold text-blue-700 mb-3">
              {service.title}
            </h3>

            <p className="text-gray-600 mb-6">{service.shortDescription}</p>

            <motion.div whileTap={{ scale: 0.95 }}>
              <Link
                href={`/services/${slug}`}
                className="inline-block bg-blue-700 hover:bg-blue-800 text-white px-6 py-3 rounded-lg transition"
              >
                عرض التفاصيل
              </Link>
            </motion.div>
          </div>
        </motion.div>
      ))}
    </motion.div>
  );
}