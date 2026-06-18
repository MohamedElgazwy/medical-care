import Image from "next/image";
import { notFound } from "next/navigation";
import CallButtons from "@/app/components/CallButtons";
import ArticleMotionWrapper from "@/app/components/ArticleMotionWrapper";
import { articlesData } from "@/app/data/articles";

/* ─────────────────────────────────────────
   Static Generation — pre-renders all article
   slugs at build time → zero runtime cost
───────────────────────────────────────── */
export async function generateStaticParams() {
  return Object.keys(articlesData).map((slug) => ({ slug }));
}

/* ─────────────────────────────────────────
   Metadata — per-article SEO
───────────────────────────────────────── */
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const article = articlesData[slug];
  if (!article) return {};

  return {
    title: article.title,
    description: article.excerpt,
    keywords: [
      article.title,
      "مقال طبي",
      "نبض الحياة",
      "رعاية منزلية",
      "صحة",
    ],
    openGraph: {
      title: `${article.title} | نبض الحياة`,
      description: article.excerpt,
      type: "article",
      publishedTime: article.date,
      images: [
        {
          url: article.image,
          width: 1200,
          height: 630,
          alt: article.title,
        },
      ],
    },
  };
}

/* ─────────────────────────────────────────
   Content Parser
   Turns plain-text article content into
   semantic HTML that Google can understand.

   Conventions used in articles.js:
     " Title"  → <h2> (starts with a space + emoji/text)
     "- item"  → <li> inside <ul>
     ""        → spacer / section break
     anything else → <p>
───────────────────────────────────────── */
function parseArticleContent(content) {
  const lines = content.trim().split("\n");
  const elements = [];
  let listBuffer = [];

  const flushList = (key) => {
    if (listBuffer.length > 0) {
      elements.push(
        <ul
          key={`ul-${key}`}
          className="list-disc list-inside space-y-2 mb-6 text-gray-700"
        >
          {listBuffer.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ul>
      );
      listBuffer = [];
    }
  };

  lines.forEach((line, i) => {
    // Blank line → section spacer
    if (line.trim() === "") {
      flushList(i);
      elements.push(<div key={`br-${i}`} className="mb-4" />);
      return;
    }

    // Heading: lines that start with a space + contain text
    // e.g. " المسبب الرئيسي" or " عوامل الخطر"
    if (line.match(/^\s[^\-]/)) {
      flushList(i);
      const text = line.trim();
      elements.push(
        <h2
          key={`h2-${i}`}
          className="text-xl font-bold text-blue-700 mt-8 mb-3"
        >
          {text}
        </h2>
      );
      return;
    }

    // List item: starts with "- "
    if (line.startsWith("- ")) {
      listBuffer.push(line.slice(2).trim());
      return;
    }

    // Default: paragraph
    flushList(i);
    elements.push(
      <p key={`p-${i}`} className="text-gray-700 leading-relaxed mb-4">
        {line.trim()}
      </p>
    );
  });

  // Flush any remaining list items
  flushList("end");

  return elements;
}

/* ─────────────────────────────────────────
   Page Component
───────────────────────────────────────── */
export default async function ArticlePage({ params }) {
  const { slug } = await params;
  const article = articlesData[slug];

  if (!article) notFound();

  return (
    <main className="min-h-screen bg-white">

      {/* ── HERO ── */}
      <section className="bg-gradient-to-b from-blue-50 to-white py-20">
        <ArticleMotionWrapper>
          <div className="max-w-4xl mx-auto px-6 text-center">
            <span className="inline-block mb-4 text-sm font-semibold text-blue-600 bg-blue-100 px-4 py-1 rounded-full">
              مقالة طبية
            </span>

            {/* h1 — contains the primary keyword */}
            <h1 className="text-4xl font-bold text-gray-900 mb-6">
              {article.title}
            </h1>

            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              {article.excerpt}
            </p>
          </div>
        </ArticleMotionWrapper>
      </section>

      {/* ── HERO IMAGE ── */}
      <section className="relative">
        <div className="max-w-5xl mx-auto px-6 -mt-16">
          <ArticleMotionWrapper delay={0.2}>
            <Image
              src={article.image}
              alt={article.title}
              width={1200}
              height={600}
              priority
              sizes="(max-width: 768px) 100vw, 80vw"
              quality={85}
              className="rounded-2xl shadow-xl w-full h-auto object-cover"
            />
          </ArticleMotionWrapper>
        </div>
      </section>

      {/* ── ARTICLE BODY ── */}
      <section className="py-20">
        <div className="max-w-3xl mx-auto px-6">
          <ArticleMotionWrapper delay={0.3}>
            {/*
              <article> with semantic role — signals to Google this is
              editorial content, boosting E-E-A-T signals.
            */}
            <article
              dir="rtl"
              className="
                prose prose-lg max-w-none
                prose-headings:text-blue-700
                prose-headings:font-bold
                prose-p:text-gray-700
                prose-li:text-gray-700
              "
            >
              {parseArticleContent(article.content)}
            </article>
          </ArticleMotionWrapper>

          {/* ── PUBLISH DATE (structured) ── */}
          {article.date && (
            <ArticleMotionWrapper delay={0.35}>
              <p className="mt-8 text-sm text-gray-400 text-center">
                تاريخ النشر:{" "}
                <time dateTime={article.date}>
                  {new Date(article.date).toLocaleDateString("ar-EG", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </time>
              </p>
            </ArticleMotionWrapper>
          )}

          {/* ── MEDICAL DISCLAIMER ── */}
          <ArticleMotionWrapper delay={0.4}>
            <div className="mt-12 bg-blue-50 border-r-4 border-blue-600 p-6 rounded-xl">
              <h3 className="text-xl font-bold text-blue-700 mb-3">
                📌 تنويه طبي
              </h3>
              <p className="text-gray-700">
                المعلومات الواردة للتوعية فقط ولا تغني عن استشارة الطبيب المختص.
              </p>
            </div>
          </ArticleMotionWrapper>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="bg-blue-50 py-20 text-center">
        <ArticleMotionWrapper>
          <h2 className="text-3xl font-bold text-blue-700 mb-6">
            هل تحتاج إلى استشارة طبية منزلية؟
          </h2>

          <p className="text-gray-700 mb-8">
            فريق Nabd Alhayaat جاهز لمساعدتك داخل منزلك
          </p>

          <CallButtons serviceName="استشارة طبية منزلية" />
        </ArticleMotionWrapper>
      </section>

    </main>
  );
}