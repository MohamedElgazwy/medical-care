"use client";

export default function FloatingContactButtons({
  serviceName = "الخدمات الطبية المنزلية",
}) {
  const phoneNumber = "201024193594";

  const whatsappMessage = `مرحباً، أود الاستفسار عن خدمة ${serviceName}`;
  const whatsappLink = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(
    whatsappMessage
  )}`;

  const callLink = `tel:+${phoneNumber}`;

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-4">
      <a
        href={whatsappLink}
        target="_blank"
        aria-label="WhatsApp"
        className="w-14 h-14 rounded-full bg-[#25D366] hover:bg-[#1ebe5d] flex items-center justify-center text-white shadow-2xl transition-all duration-300 hover:scale-110"
      >
        <svg viewBox="0 0 32 32" className="w-7 h-7 fill-current" aria-hidden="true">
          <path d="M19.11 17.52c-.27-.14-1.58-.78-1.82-.86-.24-.09-.42-.14-.6.13-.18.27-.69.86-.85 1.03-.16.18-.31.2-.58.07-.27-.14-1.13-.42-2.15-1.35-.8-.71-1.34-1.58-1.5-1.85-.16-.27-.02-.41.12-.54.12-.12.27-.31.4-.47.13-.16.18-.27.27-.45.09-.18.05-.34-.02-.47-.07-.14-.6-1.44-.83-1.97-.22-.53-.45-.45-.6-.46-.16 0-.34-.01-.52-.01-.18 0-.47.07-.72.34-.24.27-.93.91-.93 2.22 0 1.31.95 2.57 1.08 2.75.13.18 1.86 2.84 4.51 3.98.63.27 1.12.44 1.5.56.63.2 1.2.17 1.66.1.51-.08 1.58-.65 1.8-1.28.22-.63.22-1.17.16-1.28-.07-.11-.25-.18-.52-.31z" />
          <path d="M16.02 3.2c-7.07 0-12.8 5.73-12.8 12.8 0 2.26.6 4.47 1.74 6.4L3.2 28.8l6.56-1.72a12.73 12.73 0 0 0 6.26 1.64h.01c7.07 0 12.8-5.73 12.8-12.8S23.1 3.2 16.02 3.2zm0 23.33h-.01c-1.9 0-3.77-.51-5.4-1.47l-.39-.23-3.9 1.02 1.04-3.8-.25-.39a10.58 10.58 0 0 1-1.63-5.64c0-5.86 4.77-10.63 10.64-10.63 2.84 0 5.5 1.11 7.5 3.11a10.55 10.55 0 0 1 3.11 7.52c0 5.86-4.77 10.63-10.64 10.63z" />
        </svg>
      </a>

      <a
        href={callLink}
        aria-label="Call"
        className="w-14 h-14 rounded-full bg-orange-500 hover:bg-orange-600 flex items-center justify-center text-white shadow-2xl transition-all duration-300 hover:scale-110"
      >
        <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current" aria-hidden="true">
          <path d="M6.62 10.79a15.46 15.46 0 0 0 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1C10.85 21 3 13.15 3 3.99c0-.55.45-1 1-1H7.5c.55 0 1 .45 1 1 0 1.24.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.21z" />
        </svg>
      </a>
    </div>
  );
}
