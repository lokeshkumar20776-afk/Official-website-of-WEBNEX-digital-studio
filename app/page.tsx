
"use client";

import { useState } from "react";
import CursorBackground from "./CursorBackground";

const WHATSAPP_LINK =
  "https://wa.me/917989089701?text=Hi%20WEBNEX!%20I%20am%20interested%20in%20your%20website%20development%20services.";

const services = [
  {
    number: "01",
    title: "Website Development",
    description:
      "High-performance, modern websites that make your brand stand out.",
  },
  {
    number: "02",
    title: "Business Websites",
    description:
      "Professional digital experiences for ambitious businesses.",
  },
  {
    number: "03",
    title: "Creative Design",
    description:
      "Beautiful interfaces with thoughtful details and smooth interactions.",
  },
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#070710] text-white">
      <CursorBackground />

      <div className="relative z-10">
        {/* NAVIGATION */}
        <nav className="sticky top-0 z-50 flex items-center justify-between border-b border-white/10 bg-[#070710]/90 px-6 py-5 backdrop-blur-xl md:px-16">
          <a
            href="#home"
            onClick={() => setMenuOpen(false)}
            className="text-2xl font-bold tracking-[0.25em]"
          >
            WEB<span className="text-blue-400">NEX</span>
          </a>

          {/* DESKTOP MENU */}
          <div className="hidden items-center gap-8 text-sm text-gray-300 md:flex">
            <a href="#home" className="transition hover:text-blue-400">
              Home
            </a>
            <a href="#about" className="transition hover:text-blue-400">
              About
            </a>
            <a href="#services" className="transition hover:text-blue-400">
              Services
            </a>
            <a href="#work" className="transition hover:text-blue-400">
              Our Work
            </a>
          </div>

          <div className="flex items-center gap-4">
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden rounded-full border border-blue-400/60 px-6 py-2 text-sm transition hover:bg-blue-500 sm:inline-block"
            >
              Let's Talk ↗
            </a>

            {/* MOBILE HAMBURGER BUTTON */}
            <button
              type="button"
              onClick={() => setMenuOpen(!menuOpen)}
              className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 md:hidden"
              aria-label="Toggle navigation menu"
              aria-expanded={menuOpen}
            >
              <span
                className={`h-0.5 w-6 bg-white transition-all duration-300 ${
                  menuOpen ? "translate-y-2 rotate-45" : ""
                }`}
              />
              <span
                className={`h-0.5 w-6 bg-white transition-all duration-300 ${
                  menuOpen ? "opacity-0" : ""
                }`}
              />
              <span
                className={`h-0.5 w-6 bg-white transition-all duration-300 ${
                  menuOpen ? "-translate-y-2 -rotate-45" : ""
                }`}
              />
            </button>
          </div>

          {/* MOBILE DROPDOWN MENU */}
          {menuOpen && (
            <div className="absolute left-0 top-full flex w-full flex-col gap-6 border-b border-white/10 bg-[#0b0b18] px-6 py-8 text-gray-300 shadow-2xl md:hidden">
              <a
                href="#home"
                onClick={() => setMenuOpen(false)}
                className="transition hover:text-blue-400"
              >
                Home
              </a>

              <a
                href="#about"
                onClick={() => setMenuOpen(false)}
                className="transition hover:text-blue-400"
              >
                About
              </a>

              <a
                href="#services"
                onClick={() => setMenuOpen(false)}
                className="transition hover:text-blue-400"
              >
                Services
              </a>

              <a
                href="#work"
                onClick={() => setMenuOpen(false)}
                className="transition hover:text-blue-400"
              >
                Our Work
              </a>

              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMenuOpen(false)}
                className="font-semibold text-blue-400"
              >
                Let's Talk ↗
              </a>
            </div>
          )}
        </nav>

        {/* HERO */}
        <section
          id="home"
          className="flex min-h-[85vh] flex-col justify-center px-6 py-24 md:px-20"
        >
          <p className="mb-7 text-sm tracking-[0.4em] text-blue-400">
            DIGITAL INNOVATION STUDIO
          </p>

          <h1 className="max-w-6xl text-5xl font-bold leading-tight md:text-8xl">
            We create
            <span className="block bg-gradient-to-r from-blue-400 via-purple-400 to-cyan-300 bg-clip-text text-transparent">
              digital experiences
            </span>
            that matter.
          </h1>

          <p className="mt-8 max-w-xl text-lg leading-8 text-gray-400">
            We transform ideas into powerful digital experiences.
            WEBNEX builds modern websites for the next generation
            of businesses.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#work"
              className="rounded-full bg-blue-500 px-8 py-4 font-semibold transition hover:scale-105 hover:bg-blue-400"
            >
              Explore Our Work ↗
            </a>

            <a
              href="#services"
              className="rounded-full border border-white/20 px-8 py-4 transition hover:border-blue-400"
            >
              Discover Services
            </a>
          </div>
        </section>

        {/* ABOUT */}
        <section
          id="about"
          className="border-y border-white/10 bg-white/[0.02] px-6 py-24 md:px-20"
        >
          <p className="text-sm tracking-[0.3em] text-blue-400">
            ABOUT WEBNEX
          </p>

          <h2 className="mt-6 max-w-4xl text-4xl font-bold leading-tight md:text-6xl">
            We believe every business deserves a powerful digital presence.
          </h2>

          <p className="mt-8 max-w-2xl text-lg leading-8 text-gray-400">
            WEBNEX is a digital web development brand focused on
            creating modern, responsive and creative websites.
            We turn ideas into digital experiences that help
            businesses move forward.
          </p>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            <div className="rounded-xl border border-white/10 p-6 transition hover:border-blue-400">
              <h3 className="text-2xl font-bold">Creative</h3>
              <p className="mt-3 text-gray-400">
                Design that makes an impression.
              </p>
            </div>

            <div className="rounded-xl border border-white/10 p-6 transition hover:border-purple-400">
              <h3 className="text-2xl font-bold">Modern</h3>
              <p className="mt-3 text-gray-400">
                Technology built for today.
              </p>
            </div>

            <div className="rounded-xl border border-white/10 p-6 transition hover:border-cyan-400">
              <h3 className="text-2xl font-bold">Responsive</h3>
              <p className="mt-3 text-gray-400">
                Experiences across every screen.
              </p>
            </div>
          </div>
        </section>

        {/* SERVICES */}
        <section id="services" className="px-6 py-24 md:px-20">
          <p className="text-sm tracking-[0.3em] text-blue-400">
            WHAT WE CREATE
          </p>

          <h2 className="mt-5 max-w-3xl text-4xl font-bold md:text-6xl">
            Ideas into digital reality.
          </h2>

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {services.map((service) => (
              <div
                key={service.number}
                className="rounded-2xl border border-white/10 bg-[#10101b]/80 p-8 transition duration-300 hover:-translate-y-2 hover:border-blue-400/70"
              >
                <p className="text-blue-400">{service.number}</p>

                <h3 className="mt-12 text-2xl font-semibold">
                  {service.title}
                </h3>

                <p className="mt-5 leading-7 text-gray-400">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* PORTFOLIO */}
        <section id="work" className="px-6 py-24 md:px-20">
          <p className="text-sm tracking-[0.3em] text-blue-400">
            SELECTED WORK
          </p>

          <h2 className="mt-5 text-4xl font-bold md:text-6xl">
            Made to stand out.
          </h2>

          <div className="mt-12 rounded-3xl border border-white/10 bg-gradient-to-br from-blue-950/50 to-purple-950/40 p-8 md:p-16">
            <p className="text-sm tracking-widest text-blue-300">
              PROJECT 001
            </p>

            <h3 className="mt-6 text-5xl font-bold md:text-7xl">
              THE NOIR
            </h3>

            <p className="mt-6 max-w-xl leading-8 text-gray-300">
              A premium restaurant website concept created by WEBNEX,
              combining elegant design with a modern digital experience.
            </p>

            <a
              href="https://webnex-restaurant-demo.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-9 inline-block rounded-full border border-blue-300 px-8 py-4 transition hover:bg-blue-400 hover:text-black"
            >
              View Live Project ↗
            </a>
          </div>
        </section>

        {/* CONTACT */}
        <section
          id="contact"
          className="px-6 py-28 text-center md:px-20"
        >
          <p className="text-sm tracking-[0.3em] text-blue-400">
            LET'S WORK TOGETHER
          </p>

          <h2 className="mx-auto mt-6 max-w-4xl text-5xl font-bold md:text-7xl">
            Have an idea?
            <span className="block text-blue-400">
              Let's build it.
            </span>
          </h2>

          <p className="mx-auto mt-7 max-w-xl text-gray-400">
            Let's turn your vision into a powerful digital experience.
          </p>

          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-10 inline-block rounded-full bg-blue-500 px-9 py-4 font-semibold transition hover:scale-105 hover:bg-blue-400"
          >
            Get in Touch on WhatsApp ↗
          </a>
        </section>

        {/* FOOTER */}
        <footer className="flex flex-col justify-between gap-4 border-t border-white/10 px-6 py-8 text-sm text-gray-500 md:flex-row md:px-20">
          <p>© 2026 WEBNEX. All rights reserved.</p>
          <p>Designed to build what's next.</p>
        </footer>
      </div>
    </main>
  );
}
