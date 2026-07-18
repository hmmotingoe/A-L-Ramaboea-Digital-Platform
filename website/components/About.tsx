export default function About() {
  return (
    <section
      id="about"
      className="bg-white py-24"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        {/* Header */}

        <div className="text-center max-w-3xl mx-auto">

          <p className="uppercase tracking-[0.35em] text-yellow-500 font-bold">
            About Our Firm
          </p>

          <h2 className="mt-5 text-5xl font-black text-slate-900">
            Delivering Trusted Legal
            <br />
            Solutions Across South Africa
          </h2>

          <p className="mt-8 text-xl text-slate-600 leading-9">
            A L Ramaboea Attorneys Inc. is a modern South African law firm
            committed to providing professional legal services with integrity,
            excellence and practical solutions for individuals, businesses,
            municipalities and government institutions.
          </p>

        </div>

        {/* Main Content */}

        <div className="grid lg:grid-cols-2 gap-16 mt-20">

          {/* Left Side */}

          <div>

            <h3 className="text-3xl font-bold text-slate-900 mb-8">
              Who We Are
            </h3>

            <p className="text-slate-700 leading-8 mb-6">
              Established in 2021, A L Ramaboea Attorneys Inc.
              has built a reputation for providing reliable legal
              representation with professionalism and integrity.
            </p>

            <p className="text-slate-700 leading-8 mb-6">
              Our attorneys combine legal knowledge with practical
              experience to help clients resolve disputes, protect
              their rights and achieve successful outcomes.
            </p>

            <p className="text-slate-700 leading-8">
              We proudly serve clients from our Pretoria and
              Polokwane offices and continue expanding our services
              throughout South Africa.
            </p>

            {/* Statistics */}

            <div className="grid grid-cols-2 gap-6 mt-12">

              <div className="bg-slate-100 rounded-2xl p-8 text-center">

                <h3 className="text-5xl font-black text-yellow-500">
                  2021
                </h3>

                <p className="mt-3 text-slate-700">
                  Established
                </p>

              </div>

              <div className="bg-slate-100 rounded-2xl p-8 text-center">

                <h3 className="text-5xl font-black text-yellow-500">
                  2
                </h3>

                <p className="mt-3 text-slate-700">
                  Offices
                </p>

              </div>

              <div className="bg-slate-100 rounded-2xl p-8 text-center">

                <h3 className="text-5xl font-black text-yellow-500">
                  10+
                </h3>

                <p className="mt-3 text-slate-700">
                  Practice Areas
                </p>

              </div>

              <div className="bg-slate-100 rounded-2xl p-8 text-center">

                <h3 className="text-5xl font-black text-yellow-500">
                  100%
                </h3>

                <p className="mt-3 text-slate-700">
                  Client Commitment
                </p>

              </div>

            </div>

          </div>

          {/* Right Side */}

          <div className="bg-slate-950 rounded-3xl p-12">

            <h3 className="text-4xl font-bold text-white mb-10">
              Why Clients Trust Us
            </h3>

            <div className="space-y-10">

              <div>

                <h4 className="text-yellow-400 text-2xl font-bold">
                  Integrity
                </h4>

                <p className="text-slate-300 mt-3 leading-8">
                  Honest advice, ethical conduct and complete
                  transparency in every legal matter.
                </p>

              </div>

              <div>

                <h4 className="text-yellow-400 text-2xl font-bold">
                  Excellence
                </h4>

                <p className="text-slate-300 mt-3 leading-8">
                  Delivering practical, effective and
                  results-driven legal solutions.
                </p>

              </div>

              <div>

                <h4 className="text-yellow-400 text-2xl font-bold">
                  Client Focus
                </h4>

                <p className="text-slate-300 mt-3 leading-8">
                  Every client receives personal attention,
                  responsive communication and dedicated service.
                </p>

              </div>

              <div>

                <h4 className="text-yellow-400 text-2xl font-bold">
                  Professionalism
                </h4>

                <p className="text-slate-300 mt-3 leading-8">
                  Maintaining the highest standards of legal
                  practice and confidentiality.
                </p>

              </div>

            </div>

          </div>

        </div>

        {/* Mission & Vision */}

        <div className="grid md:grid-cols-2 gap-10 mt-24">

          <div className="bg-yellow-50 rounded-3xl p-10 border border-yellow-200">

            <h3 className="text-3xl font-bold text-slate-900 mb-6">
              Our Mission
            </h3>

            <p className="text-slate-700 leading-8">
              To provide outstanding legal services through integrity,
              professionalism and innovative legal solutions while
              protecting the interests of every client.
            </p>

          </div>

          <div className="bg-slate-900 rounded-3xl p-10">

            <h3 className="text-3xl font-bold text-yellow-400 mb-6">
              Our Vision
            </h3>

            <p className="text-slate-300 leading-8">
              To be recognised as one of South Africa's leading law
              firms, known for excellence, trusted advice and lasting
              client relationships.
            </p>

          </div>

        </div>

      </div>
    </section>
  );
}