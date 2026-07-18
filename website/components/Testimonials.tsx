export default function Testimonials() {
  const testimonials = [
    {
      name: "Corporate Client",
      company: "Commercial Business",
      text: "A L Ramaboea Attorneys Inc. provided exceptional legal guidance with professionalism, responsiveness and practical solutions.",
    },
    {
      name: "Private Client",
      company: "Pretoria",
      text: "The team handled my legal matter with care and integrity. I was informed throughout the process and achieved an excellent outcome.",
    },
    {
      name: "Municipal Client",
      company: "Local Government",
      text: "Reliable legal advice, strong litigation support and outstanding professionalism from start to finish.",
    },
  ];

  return (
    <section
      id="testimonials"
      className="bg-white py-24"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        <div className="text-center mb-16">

          <p className="uppercase tracking-[0.35em] text-yellow-500 font-bold">
            Testimonials
          </p>

          <h2 className="mt-5 text-5xl font-black text-slate-900">
            What Our Clients Say
          </h2>

          <p className="mt-8 max-w-3xl mx-auto text-xl text-slate-600">
            Our commitment to excellence is reflected in the trust and
            confidence our clients place in us.
          </p>

        </div>

        <div className="grid lg:grid-cols-3 gap-8">

          {testimonials.map((testimonial) => (

            <div
              key={testimonial.name}
              className="rounded-3xl bg-slate-50 border border-slate-200 p-10 shadow-lg hover:border-yellow-400 transition"
            >

              <div className="text-yellow-500 text-4xl mb-6">
                ★★★★★
              </div>

              <p className="italic text-slate-700 leading-8">
                "{testimonial.text}"
              </p>

              <div className="mt-8 border-t pt-6">

                <h4 className="text-xl font-bold text-slate-900">
                  {testimonial.name}
                </h4>

                <p className="text-slate-500">
                  {testimonial.company}
                </p>

              </div>

            </div>

          ))}

        </div>

      </div>
    </section>
  );
}