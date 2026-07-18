"use client";

import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-slate-950/95 backdrop-blur-md border-b border-yellow-500/20 shadow-lg">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        <div className="flex items-center justify-between h-20">

          {/* Logo */}
          <Link href="/" className="flex flex-col">
            <span className="text-2xl font-bold text-white">
              A L Ramaboea
            </span>

            <span className="text-xs uppercase tracking-[0.35em] text-yellow-400">
              Attorneys Inc.
            </span>
          </Link>

          {/* Desktop Menu */}
          <nav className="hidden lg:flex items-center gap-8">

            <a
              href="#home"
              className="text-white hover:text-yellow-400 transition"
            >
              Home
            </a>

            <a
              href="#about"
              className="text-white hover:text-yellow-400 transition"
            >
              About
            </a>

            <a
              href="#practice"
              className="text-white hover:text-yellow-400 transition"
            >
              Practice Areas
            </a>

            <a
              href="#why"
              className="text-white hover:text-yellow-400 transition"
            >
              Why Choose Us
            </a>

            <a
              href="#attorneys"
              className="text-white hover:text-yellow-400 transition"
            >
              Attorneys
            </a>

            <a
              href="#contact"
              className="text-white hover:text-yellow-400 transition"
            >
              Contact
            </a>

          </nav>

          {/* Desktop Button */}
          <a
            href="#contact"
            className="hidden lg:inline-flex bg-yellow-400 hover:bg-yellow-300 text-black font-bold px-6 py-3 rounded-xl transition"
          >
            Book Consultation
          </a>

          {/* Mobile Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="lg:hidden text-white text-3xl"
          >
            ☰
          </button>

        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="lg:hidden pb-6">

            <div className="flex flex-col gap-4">

              <a href="#home" onClick={closeMenu} className="text-white">
                Home
              </a>

              <a href="#about" onClick={closeMenu} className="text-white">
                About
              </a>

              <a href="#practice" onClick={closeMenu} className="text-white">
                Practice Areas
              </a>

              <a href="#why" onClick={closeMenu} className="text-white">
                Why Choose Us
              </a>

              <a href="#attorneys" onClick={closeMenu} className="text-white">
                Attorneys
              </a>

              <a href="#contact" onClick={closeMenu} className="text-white">
                Contact
              </a>

            </div>

          </div>
        )}

      </div>
    </header>
  );
}