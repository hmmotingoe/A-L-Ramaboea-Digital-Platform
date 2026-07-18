export default function OurStory() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">

        <div>
          <p className="uppercase tracking-[0.3em] text-yellow-500 font-semibold mb-4">
            Our Story
          </p>

          <h2 className="text-5xl font-bold text-slate-900 mb-8">
            Delivering Trusted Legal Solutions Across South Africa
          </h2>

          <p className="text-lg text-slate-600 leading-8 mb-6">
            Established in 2021, A L Ramaboea Attorneys Inc. provides
            professional legal services founded on integrity,
            excellence and practical legal solutions.
          </p>

          <p className="text-lg text-slate-600 leading-8">
            From our Pretoria and Polokwane offices, we proudly
            serve individuals, businesses, municipalities and
            government institutions throughout South Africa.
          </p>
        </div>

        <div className="bg-slate-900 rounded-3xl p-10 text-white">
          <h3 className="text-3xl font-bold mb-8">
            Why Clients Choose Us
          </h3>

          <ul className="space-y-5 text-lg">
            <li>✔ Integrity</li>
            <li>✔ Professional Excellence</li>
            <li>✔ Practical Legal Advice</li>
            <li>✔ Client Commitment</li>
            <li>✔ Responsive Communication</li>
          </ul>
        </div>

      </div>
    </section>
  );
}