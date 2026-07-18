import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-black text-white">

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-20">

        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">

          {/* Company Information */}
          <div>

            <h2 className="text-3xl font-black text-yellow-400">
              A L Ramaboea
            </h2>

            <p className="text-lg text-white">
              Attorneys Inc.
            </p>

            <p className="mt-6 text-slate-400 leading-8">
              Delivering trusted legal advice and practical legal
              solutions with professionalism, integrity and excellence
              throughout South Africa.
            </p>

          </div>

          {/* Quick Links */}
          <div>

            <h3 className="text-xl font-bold mb-6">
              Quick Links
            </h3>

            <nav className="space-y-4">

              <Link
                href="/#home"
                className="block text-slate-400 hover:text-yellow-400 transition"
              >
                Home
              </Link>

              <Link
                href="/#about"
                className="block text-slate-400 hover:text-yellow-400 transition"
              >
                About
              </Link>

              <Link
                href="/#practice"
                className="block text-slate-400 hover:text-yellow-400 transition"
              >
                Practice Areas
              </Link>

              <Link
                href="/#why"
                className="block text-slate-400 hover:text-yellow-400 transition"
              >
                Why Choose Us
              </Link>

              <Link
                href="/#attorneys"
                className="block text-slate-400 hover:text-yellow-400 transition"
              >
                Attorneys
              </Link>

              <Link
                href="/#contact"
                className="block text-slate-400 hover:text-yellow-400 transition"
              >
                Contact
              </Link>

            </nav>

          </div>

          {/* Practice Areas */}
          <div>

            <h3 className="text-xl font-bold mb-6">
              Practice Areas
            </h3>

            <ul className="space-y-3 text-slate-400">

              <li>Civil Litigation</li>
              <li>Criminal Law</li>
              <li>Family Law</li>
              <li>Commercial Law</li>
              <li>Labour Law</li>
              <li>Property Law</li>
              <li>Wills & Estates</li>
              <li>Mediation</li>

            </ul>

          </div>

          {/* Contact Information */}
          <div>

            <h3 className="text-xl font-bold mb-6">
              Contact Us
            </h3>

            <div className="space-y-5 text-slate-400">

              <div>
                <h4 className="font-semibold text-white">
                  Pretoria Office
                </h4>

                <p>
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
                  Polokwane Office
                </h4>

                <p>
                  107 Marshall Street
                  <br />
                  Polokwane
                </p>
              </div>

              <div>

                <p>
                  <strong className="text-white">
                    Tel:
                  </strong>{" "}
                  076 693 8936
                </p>

                <p>
                  <strong className="text-white">
                    Email:
                  </strong>{" "}
                  info@ramaboeaatt.co.za
                </p>

                <p>
                  <strong className="text-white">
                    Office Hours:
                  </strong>
                  <br />
                  Monday – Friday
                  <br />
                  08:00 – 17:00
                </p>

              </div>

            </div>

          </div>

        </div>

      </div>

      {/* Bottom Footer */}

      <div className="border-t border-slate-800">

        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-8 flex flex-col md:flex-row justify-between items-center gap-4">

          <p className="text-slate-500 text-sm">
            © {new Date().getFullYear()} A L Ramaboea Attorneys Inc.
            All Rights Reserved.
          </p>

          <p className="text-slate-500 text-sm">
            Built with professionalism, integrity and excellence.
          </p>

        </div>

      </div>

    </footer>
  );
}