export default function Contact() {
  return (
    <section
      id="contact"
      className="bg-slate-950 py-24 text-white"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        <div className="text-center mb-16">

          <p className="uppercase tracking-[0.35em] text-yellow-400 font-bold">
            Contact Us
          </p>

          <h2 className="mt-5 text-5xl font-black">
            Speak With Our Attorneys
          </h2>

          <p className="mt-8 max-w-3xl mx-auto text-xl text-gray-300">
            Whether you need legal advice, legal representation or wish to
            schedule a consultation, our team is ready to assist.
          </p>

        </div>

        <div className="grid lg:grid-cols-2 gap-10">

          {/* Pretoria Office */}

          <div className="rounded-3xl bg-slate-900 border border-yellow-400/20 p-10">

            <h3 className="text-3xl font-bold text-yellow-400 mb-8">
              Pretoria Office
            </h3>

            <div className="space-y-6">

              <div>
                <h4 className="font-semibold text-white">
                  Address
                </h4>

                <p className="mt-2 text-gray-300 leading-8">
                  217 Pretorius Street
                  <br />
                  Corner Barend Van Erkom Street
                  <br />
                  Office 513
                  <br />
                  Pretoria
                </p>
              </div>

              <div>
                <h4 className="font-semibold text-white">
                  Telephone
                </h4>

                <p className="mt-2 text-gray-300">
                  076 693 8936
                </p>
              </div>

              <div>
                <h4 className="font-semibold text-white">
                  Email
                </h4>

                <p className="mt-2 text-yellow-400">
                  info@ramaboeaatt.co.za
                </p>
              </div>

            </div>

          </div>

          {/* Polokwane Office */}

          <div className="rounded-3xl bg-slate-900 border border-yellow-400/20 p-10">

            <h3 className="text-3xl font-bold text-yellow-400 mb-8">
              Polokwane Office
            </h3>

            <div className="space-y-6">

              <div>
                <h4 className="font-semibold text-white">
                  Address
                </h4>

                <p className="mt-2 text-gray-300 leading-8">
                  107 Marshall Street
                  <br />
                  Polokwane
                </p>
              </div>

              <div>
                <h4 className="font-semibold text-white">
                  Telephone
                </h4>

                <p className="mt-2 text-gray-300">
                  076 693 8936
                </p>
              </div>

              <div>
                <h4 className="font-semibold text-white">
                  Email
                </h4>

                <p className="mt-2 text-yellow-400">
                  info@ramaboeaatt.co.za
                </p>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}