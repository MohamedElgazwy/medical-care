import Image from "next/image";
import Link from "next/link";
import CallButtons from "@/app/components/CallButtons";
import WhyChooseUs from "@/app/components/WhyChooseUs";
import { servicesData } from "@/app/data/services";
import CounterNumbers from "./components/CounterNumbers";

export default function Home() {
  const services = Object.entries(servicesData).slice(0, 6);

  return (
    <main className="min-h-screen">
      <section className="pb-20 pt-10 bg-blue-50 overflow-hidden">
        <div className="text-center mb-5 mx-2">
          <span className="inline-block text-blue-700 font-bold text-3xl tracking-wide">
            نبض الحياة للرعاية المنزلية _ Nabd Alhayaat For Home Car
          </span>
        </div>

        <div className="text-center mb-10">
          <span className="inline-block text-blue-700 font-semibold text-2xl tracking-wide">
            “مستشفى فى بيتك”
          </span>
        </div>

        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-4xl font-bold text-gray-900 mb-6 leading-tight">
              رعاية طبية منزلية متخصصة
              <br />
              تصل إليك بسرعة وأمان.
            </h1>

            <p className="text-gray-700 text-lg mb-8 leading-relaxed">
              نوفر خدمات المستشفى في المنزل بأعلى معايير الجودة، على يد طاقم طبي وتمريضي محترف.
            </p>

            <CallButtons serviceName="التمريض المنزلي" />
          </div>

          <div>
            <Image
              src="/images/photo1.jpg"
              alt="Home Medical Care"
              width={600}
              height={450}
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
              className="rounded-2xl shadow-lg w-full h-auto"
            />
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-bold text-blue-700 mb-4">خدماتنا الطبية</h2>
            <p className="text-gray-600 text-lg">باقات رعاية صحية منزلية تناسب جميع الاحتياجات</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {services.map(([slug, service]) => (
              <article
                key={slug}
                className="bg-slate-50 rounded-xl shadow-sm hover:shadow-lg overflow-hidden transition-transform duration-300 hover:-translate-y-1"
              >
                <Image
                  src={service.image}
                  alt={service.title}
                  width={400}
                  height={250}
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="w-full h-48 object-cover"
                />

                <div className="p-6 text-center">
                  <h3 className="text-xl font-bold text-blue-700 mb-3">{service.title}</h3>
                  <p className="text-gray-600 mb-6">{service.shortDescription}</p>

                  <Link
                    href={`/services/${slug}`}
                    className="inline-block bg-blue-700 hover:bg-blue-800 text-white px-6 py-3 rounded-lg transition"
                  >
                    عرض التفاصيل
                  </Link>
                </div>
              </article>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/services" className="inline-block text-blue-700 font-semibold hover:underline">
              عرض جميع الخدمات →
            </Link>
          </div>
        </div>
      </section>

      <WhyChooseUs />
      <CounterNumbers />
    </main>
  );
}
