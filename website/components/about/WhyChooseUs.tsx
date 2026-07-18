export default function WhyChooseUs() {
  const reasons = [
    "Experienced Legal Professionals",
    "Client-Focused Representation",
    "Transparent Communication",
    "Efficient Service Delivery",
    "Affordable Legal Solutions",
    "Results-Oriented Approach"
  ];

  return (
    <section className="py-20">
      <div className="max-w-6xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center mb-10">
          Why Choose Us
        </h2>

        <div className="grid md:grid-cols-2 gap-6">
          {reasons.map((reason) => (
            <div
              key={reason}
              className="border rounded-lg p-6"
            >
              ✓ {reason}
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}