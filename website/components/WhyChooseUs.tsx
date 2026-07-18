export default function WhyChooseUs() {
  return (
    <section
      id="why"
      className="bg-slate-950 py-24"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        {/* Section Header */}

        <div className="text-center max-w-3xl mx-auto">

          <p className="uppercase tracking-[0.35em] text-yellow-400 font-semibold">
            Why Choose Us
          </p>

          <h2 className="mt-6 text-5xl font-black text-white">
            Trusted Legal Professionals
          </h2>

          <p className="mt-8 text-xl text-gray-300 leading-9">
            We are committed to delivering practical legal solutions,
            professional service and lasting relationships built on trust,
            integrity and excellence.
          </p>

        </div>

        {/* Feature Cards */}

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-20">

          {/* Card 1 */}

          <div className="bg-slate-900 rounded-2xl p-8 border border-yellow-400/20 hover:border-yellow-400 transition">

            <div className="text-5xl mb-6">
              ⚖️
            </div>

            <h3 className="text-2xl font-bold text-white">
              Legal Expertise
            </h3>

            <p className="mt-4 text-gray-400 leading-8">
              Comprehensive legal knowledge across multiple areas of South African law.
            </p>

          </div>

          {/* Card 2 */}

          <div className="bg-slate-900 rounded-2xl p-8 border border-yellow-400/20 hover:border-yellow-400 transition">

            <div className="text-5xl mb-6">
              🤝
            </div>

            <h3 className="text-2xl font-bold text-white">
              Client Focused
            </h3>

            <p className="mt-4 text-gray-400 leading-8">
              Every client receives personalised attention and practical legal guidance.
            </p>

          </div>

          {/* Card 3 */}

          <div className="bg-slate-900 rounded-2xl p-8 border border-yellow-400/20 hover:border-yellow-400 transition">

            <div className="text-5xl mb-6">
              🛡️
            </div>

            <h3 className="text-2xl font-bold text-white">
              Integrity
            </h3>

            <p className="mt-4 text-gray-400 leading-8">
              We uphold the highest ethical standards while protecting our clients' interests.
            </p>

          </div>

          {/* Card 4 */}

          <div className="bg-slate-900 rounded-2xl p-8 border border-yellow-400/20 hover:border-yellow-400 transition">

            <div className="text-5xl mb-6">
              ⭐
            </div>

            <h3 className="text-2xl font-bold text-white">
              Excellence
            </h3>

            <p className="mt-4 text-gray-400 leading-8">
              Dedicated to achieving efficient, practical and results-driven legal outcomes.
            </p>

          </div>

        </div>

        {/* Bottom Statistics */}

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mt-24">

          <div className="text-center">
            <h3 className="text-5xl font-black text-yellow-400">
              2021
            </h3>
            <p className="mt-3 text-gray-400">
              Established
            </p>
          </div>

          <div className="text-center">
            <h3 className="text-5xl font-black text-yellow-400">
              10+
            </h3>
            <p className="mt-3 text-gray-400">
              Practice Areas
            </p>
          </div>

          <div className="text-center">
            <h3 className="text-5xl font-black text-yellow-400">
              2
            </h3>
            <p className="mt-3 text-gray-400">
              Office Locations
            </p>
          </div>

          <div className="text-center">
            <h3 className="text-5xl font-black text-yellow-400">
              100%
            </h3>
            <p className="mt-3 text-gray-400">
              Client Commitment
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}