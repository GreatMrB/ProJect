

const reviews = [
  {
    name: "Алексей Иванов",
    role: "CEO, TechStart",
    text: "Эта платформа позволила нам масштабироваться в 10 раз быстрее. Скорость транзакций просто поражает!",
    rating: 5,
  },
  {
    name: "Марина Сергеева",
    role: "Маркетолог",
    text: "Визуальный стиль и простота интеграции — лучшее, что я видела на рынке за последние годы.",
    rating: 5,
  },
  {
    name: "James Wilson",
    role: "Blockchain Developer",
    text: "The 120K TPS is not a myth. We've tested it in production, and it works flawlessly.",
    rating: 5,
  },
];

export default function Reviews() {
  
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "itemListElement": reviews.map((rev, index) => ({
      "@type": "Review",
      "position": index + 1,
      "author": { "@type": "Person", "name": rev.name },
      "reviewBody": rev.text,
      "reviewRating": {
        "@type": "Rating",
        "ratingValue": rev.rating.toString(),
        "bestRating": "5"
      }
    }))
  };

  return (
    <section className="py-20 px-4 max-w-6xl mx-auto">
      
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <h2 className="text-3xl md:text-5xl font-bold text-center mb-12 text-white">
        Что говорят <span className="text-purple-500">клиенты</span>
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {reviews.map((rev, i) => (
          <div key={i} className="p-8 rounded-3xl bg-gradient-to-b from-white/10 to-transparent border border-white/5">
            <div className="flex text-yellow-500 mb-4">
              {"★".repeat(rev.rating)}
            </div>
            <p className="text-gray-300 italic mb-6">"{rev.text}"</p>
            <div>
              <p className="font-bold text-white">{rev.name}</p>
              <p className="text-sm text-purple-400">{rev.role}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}