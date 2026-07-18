export default function CoreValues() {
  const values = [
    "Integrity",
    "Professional Excellence",
    "Client Commitment",
    "Confidentiality",
    "Accountability",
    "Respect"
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center mb-10">
          Our Core Values
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          {values.map((value) => (
            <div
              key={value}
              className="bg-white p-8 rounded-xl shadow text-center"
            >
              <h3 className="text-xl font-semibold">{value}</h3>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}