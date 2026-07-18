import Image from "next/image";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative pt-24 pb-20 bg-cover bg-center"
      style={{
        backgroundImage: "url('/images/hero-bg.jpg')",
      }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/75"></div>

      {/* Gold Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/70 to-yellow-900/30"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">

        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* LEFT CONTENT */}

          <div>

            <p className="uppercase tracking-[0.4em] text-yellow-400 font-bold">
              Trusted Legal Excellence
            </p>

            <div className="w-36 h-1 bg-yellow-400 mt-5 mb-10"></div>

            <h1 className="text-5xl md:text-6xl xl:text-7xl font-black leading-tight text-white">
              A L Ramaboea
              <br />
              Attorneys Inc.
            </h1>

            <p className="mt-8 text-xl leading-10 text-gray-300 max-w-xl">
              Delivering trusted legal advice and practical legal
              solutions for individuals, businesses,
              municipalities and government institutions
              throughout South Africa.
            </p>

            <div className="flex flex-wrap gap-6 mt-12">

              <a
                href="#contact"
                className="bg-yellow-400 hover:bg-yellow-300 text-black font-bold px-9 py-4 rounded-xl transition"
              >
                Book Consultation
              </a>

              <a
                href="#practice"
                className="border border-yellow-400 text-yellow-400 hover:bg-yellow-400 hover:text-black px-9 py-4 rounded-xl transition"
              >
                Explore Services
              </a>

            </div>

          </div>

          {/* RIGHT CARD */}

          <div className="flex justify-center lg:justify-end">

            <div className="w-full max-w-md rounded-3xl bg-[#0F1935]/95 border border-yellow-400/20 shadow-2xl p-10">

              <div className="flex justify-center">

                <div className="bg-white rounded-full p-5">

                  <Image
                    src="/logo.jpg"
                    alt="Ramaboea Attorneys"
                    width={120}
                    height={120}
                    priority
                  />

                </div>

              </div>

              <h2 className="mt-10 text-center text-4xl font-bold text-white">
                Professional Legal
                <br />
                Services
              </h2>

              <p className="mt-8 text-center text-gray-300 text-xl">
                Pretoria • Polokwane
              </p>

              <p className="text-center text-gray-400">
                South Africa
              </p>

              <div className="border-t border-gray-700 my-10"></div>

              <div className="grid grid-cols-2 gap-8">

                <div className="text-center">

                  <h3 className="text-6xl font-black text-yellow-400">
                    10+
                  </h3>

                  <p className="mt-2 text-gray-400">
                    Practice Areas
                  </p>

                </div>

                <div className="text-center">

                  <h3 className="text-6xl font-black text-yellow-400">
                    24/7
                  </h3>

                  <p className="mt-2 text-gray-400">
                    Client Support
                  </p>

                </div>

              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}