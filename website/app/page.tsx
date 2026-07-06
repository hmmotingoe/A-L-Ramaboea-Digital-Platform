export default function Home() {
  return (
    <main className="min-h-screen bg-white text-slate-900">

      {/* Hero Section */}
      <section className="bg-slate-900 text-white">
        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-8">

          <p className="text-sm uppercase tracking-[0.3em] text-yellow-400">
            A L Ramaboea Attorneys Inc.
          </p>

          <h1 className="mt-6 max-w-4xl text-5xl font-bold leading-tight">
            Trusted Legal Solutions for Individuals,
            Businesses and Institutions
          </h1>

          <p className="mt-8 max-w-2xl text-lg text-slate-300">
            Delivering professional, ethical and results-driven legal services
            across South Africa from our Pretoria and Polokwane offices.
          </p>

          <div className="mt-10 flex gap-4">

            <button className="rounded-lg bg-yellow-500 px-6 py-3 font-semibold text-slate-900 hover:bg-yellow-400">
              Book Consultation
            </button>

            <button className="rounded-lg border border-white px-6 py-3 hover:bg-white hover:text-slate-900">
              Our Services
            </button>

          </div>

        </div>
      </section>

      {/* About */}
      <section className="mx-auto max-w-7xl px-6 py-20">

        <h2 className="text-4xl font-bold">
          Welcome to A L Ramaboea Attorneys Inc.
        </h2>

        <p className="mt-6 max-w-4xl text-lg leading-8 text-slate-600">
          Established in 2021, our firm is committed to delivering
          high-quality legal services with integrity,
          professionalism and efficiency. We provide practical,
          client-centred legal solutions tailored to individuals,
          businesses and institutions.
        </p>

      </section>

    </main>
  );
}