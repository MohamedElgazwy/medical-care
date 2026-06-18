// ✅ SERVER COMPONENT — no "use client"
// Only HeroSection and ServicesGrid are client components.
// This means Next.js renders the page shell on the server → faster FCP/LCP.

import Link from "next/link";
import Image from "next/image";
import HeroSection from "@/app/components/HeroSection";
import WhyChooseUs from "@/app/components/WhyChooseUs";
import StatsCounters from "@/app/components/StatsCounters";
import ServicesGrid from "@/app/components/ServicesGrid";
import { servicesData } from "@/app/data/services";

export default function Home() {
  // Sliced server-side — no JS cost on client
  const services = Object.entries(servicesData).slice(0, 6);

  return (
    <main className="min-h-screen">
      {/* ── HERO (client: parallax + framer-motion) ── */}
      <HeroSection />

      {/* ── SERVICES (client: hover animations) ── */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          {/* Section header — static, no client needed */}
          <div className="text-center mb-14">
            <h2 className="text-3xl font-bold text-blue-700 mb-4">
              خدماتنا الطبية
            </h2>
            <p className="text-gray-600 text-lg">
              باقات رعاية صحية منزلية تناسب جميع الاحتياجات
            </p>
          </div>

          <ServicesGrid services={services} />

          {/* View all link */}
          <div className="text-center mt-12">
            <Link
              href="/services"
              className="inline-block text-blue-700 font-semibold hover:underline"
            >
              عرض جميع الخدمات →
            </Link>
          </div>
        </div>
      </section>

      {/* ── WHY US + STATS (client: motion + counter) ── */}
      <WhyChooseUs />
      <StatsCounters />
    </main>
  );
}