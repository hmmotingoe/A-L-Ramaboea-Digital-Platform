export default function OfficeLocations() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center mb-10">
          Our Offices
        </h2>

        <div className="grid md:grid-cols-2 gap-8">

          <div className="bg-white p-8 rounded-xl shadow">
            <h3 className="text-2xl font-bold mb-4">
              Pretoria Office
            </h3>

            <p>Serving clients throughout Gauteng.</p>
          </div>

          <div className="bg-white p-8 rounded-xl shadow">
            <h3 className="text-2xl font-bold mb-4">
              Polokwane Office
            </h3>

            <p>Serving clients throughout Limpopo.</p>
          </div>

        </div>

      </div>
    </section>
  );
}