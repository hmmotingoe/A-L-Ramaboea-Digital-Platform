export default function Attorneys() {
  const attorneys = [
    {
      name: "Adv. A L Ramaboea",
      role: "Director & Attorney",
      initials: "AR",
      expertise: [
        "Civil Litigation",
        "Commercial Law",
        "Labour Law",
        "Criminal Law",
      ],
    },
    {
      name: "Professional Legal Team",
      role: "Legal Professionals",
      initials: "LT",
      expertise: [
        "Family Law",
        "Property Law",
        "Debt Collection",
        "Alternative Dispute Resolution",
      ],
    },
  ];

  return (
    <section
      id="attorneys"
      className="bg-white py-24"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        <div className="text-center mb-16">

          <p className="uppercase tracking-[0.35em] text-yellow-500 font-bold">
            Our Team
          </p>

          <h2 className="mt-5 text-5xl font-black text-slate-900">
            Meet Our Attorneys
          </h2>

          <p className="mt-8 max-w-3xl mx-auto text-xl text-slate-600">
            Dedicated legal professionals committed to providing
            exceptional legal services with integrity,
            professionalism and excellence.
          </p>

        </div>

        <div className="grid md:grid-cols-2 gap-10">

          {attorneys.map((attorney) => (

            <div
              key={attorney.name}
              className="bg-slate-100 rounded-3xl shadow-lg p-10"
            >

              <div className="flex justify-center">

                <div className="w-32 h-32 rounded-full bg-yellow-400 flex items-center justify-center text-4xl font-black text-black">

                  {attorney.initials}

                </div>

              </div>

              <h3 className="mt-8 text-3xl font-bold text-center text-slate-900">
                {attorney.name}
              </h3>

              <p className="text-center text-yellow-600 font-semibold mt-2">
                {attorney.role}
              </p>

              <div className="mt-10">

                <h4 className="font-bold text-slate-900 mb-5">
                  Areas of Expertise
                </h4>

                <ul className="space-y-3">

                  {attorney.expertise.map((item) => (

                    <li
                      key={item}
                      className="text-slate-700"
                    >
                      • {item}
                    </li>

                  ))}

                </ul>

              </div>

              <a
                href="#contact"
                className="inline-block mt-10 bg-yellow-400 hover:bg-yellow-300 text-black font-bold px-7 py-3 rounded-xl transition"
              >
                Schedule Consultation
              </a>

            </div>

          ))}

        </div>

      </div>
    </section>
  );
}