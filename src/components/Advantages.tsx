const advantages = [
  { title: "High Speed", desc: "120K Transactions per second", icon: "⚡" },
  { title: "AI Security", desc: "Advanced neural protection", icon: "🤖" },
  { title: "Scalability", desc: "Ready for global enterprise", icon: "📈" },
];

export default function Advantages() {
  return (
    <section className="grid grid-cols-1 md:grid-cols-3 gap-8 py-1 max-w-6xl mx-auto px-4">
      {advantages.map((adv, i) => (
        <div key={i} className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-purple-500/50 transition">
          <div className="text-3xl mb-4">{adv.icon}</div>
          <h3 className="text-xl font-bold mb-2 text-white">{adv.title}</h3>
          <p className="text-gray-400">{adv.desc}</p>
        </div>
      ))}
    </section>
  );
}