// app/sitemap.js
import { servicesData } from "@/app/data/services";
import { articlesData } from "@/app/data/articles";

export default function sitemap() {
  const serviceUrls = Object.keys(servicesData).map((slug) => ({
    url: `https://nabdalhayaat.com/services/${slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const articleUrls = Object.keys(articlesData).map((slug) => ({
    url: `https://nabdalhayaat.com/articles/${slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [
    { url: "https://nabdalhayaat.com", lastModified: new Date(), priority: 1.0 },
    { url: "https://nabdalhayaat.com/services", lastModified: new Date(), priority: 0.9 },
    { url: "https://nabdalhayaat.com/about", lastModified: new Date(), priority: 0.7 },
    { url: "https://nabdalhayaat.com/contact", lastModified: new Date(), priority: 0.6 },
    { url: "https://nabdalhayaat.com/articles", lastModified: new Date(), priority: 0.8 },
    ...serviceUrls,
    ...articleUrls,
  ];
}