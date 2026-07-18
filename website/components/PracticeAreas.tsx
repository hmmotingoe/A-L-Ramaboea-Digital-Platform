export default function PracticeAreas() {
  const areas = [
    {
      title: "Civil Litigation",
      icon: "⚖️",
      description: "Professional representation in civil disputes and litigation."
    },
    {
      title: "Criminal Law",
      icon: "🏛️",
      description: "Experienced criminal defence and legal representation."
    },
    {
      title: "Family Law",
      icon: "👨‍👩‍👧",
      description: "Divorce, maintenance, custody and family matters."
    },
    {
      title: "Labour Law",
      icon: "💼",
      description: "Employment disputes and CCMA representation."
    },
    {
      title: "Property Law",
      icon: "🏠",
      description: "Transfers, leases and property transactions."
    },
    {
      title: "Commercial Law",
      icon: "📑",
      description: "Contracts, companies and commercial advice."
    },
    {
      title: "Wills & Estates",
      icon: "📜",
      description: "Estate planning and administration."
    },
    {
      title: "Mediation",
      icon: "🤝",
      description: "Alternative dispute resolution services."
    }
  ];

  return (
    <section id="practice" className="bg-slate-950 py-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        <div className="text-center mb-16">
          <p className="uppercase tracking-[0.35em] text-yellow-400 font-bold">
            Our Expertise
          </p>

          <h2 className="mt-5 text-5xl font-black text-white">
            Practice Areas
          </h2>

          <p className="mt-8 max-w-3xl mx-auto text-xl text-gray-300">
            We provide practical, strategic and results-driven legal services
            to individuals, businesses, municipalities and government institutions.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">

          {areas.map((area) => (
            <div
              key={area.title}
              className="bg-slate-900 rounded-2xl border border-yellow-400/20 p-8 hover:border-yellow-400 transition"
            >
              <div className="text-5xl mb-6">{area.icon}</div>

              <h3 className="text-2xl font-bold text-white mb-4">
                {area.title}
              </h3>

              <p className="text-gray-400 leading-8">
                {area.description}
              </p>

              <a
                href="#contact"
                className="inline-block mt-8 bg-yellow-400 text-black font-bold px-6 py-3 rounded-lg hover:bg-yellow-300 transition"
              >
                Learn More
              </a>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}