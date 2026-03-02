const stats = [
  { number: "10+", title: "سنوات خبرة" },
  { number: "5000+", title: "مريض تم خدمته" },
  { number: "150+", title: "طبيب وممرض" },
  { number: "24/7", title: "خدمة متواصلة" },
];

export default function CounterNumbers() {
  return (
    <section className="py-20 bg-blue-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {stats.map((item, i) => (
            <div key={i} className="bg-white rounded-2xl shadow-md p-6">
              <h3 className="text-4xl font-bold text-blue-700 mb-2">{item.number}</h3>
              <p className="text-gray-600 font-medium">{item.title}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
