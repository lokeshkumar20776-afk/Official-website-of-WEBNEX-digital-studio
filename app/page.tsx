
"use client";

import { useState } from "react";
import CursorBackground from "./CursorBackground";

const WHATSAPP_LINK =
  "https://wa.me/917989089701?text=Hi%20BLAZBITE!%20I%20am%20interested%20in%20your%20website%20development%20services.";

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

function WhatsAppFloat() {
  return (
    <a
      href={WHATSAPP_LINK}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with BLAZBITE on WhatsApp"
      className="fixed bottom-6 right-6 z-[100] flex h-16 w-16 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_8px_30px_rgba(37,211,102,0.4)] transition duration-300 hover:scale-110 hover:bg-[#20bd5a]"
    >
      <svg
        viewBox="0 0 32 32"
        className="h-9 w-9"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M16 .5A15.5 15.5 0 0 0 2.7 24l-2 7.3 7.5-2A15.5 15.5 0 1 0 16 .5Zm0 28.2c-2.3 0-4.5-.6-6.4-1.8l-.5-.3-4.4 1.2 1.2-4.3-.3-.5A12.7 12.7 0 1 1 16 28.7Zm7-9.5c-.4-.2-2.2-1.1-2.6-1.2-.3-.1-.6-.2-.8.2-.3.4-1 1.2-1.2 1.5-.2.2-.4.3-.8.1-2.2-1.1-3.7-2-5.2-4.5-.4-.7.4-.7 1.1-2.1.1-.3 0-.6-.1-.8-.1-.2-.8-2-.1-2.3-.2-.4-.4-.4-.7-.4h-.7c-.2 0-.6.1-.9.4-.3.4-1.2 1.2-1.2 2.9s1.3 3.3 1.5 3.5c.2.2 2.5 3.8 6 5.3 2.2 1 3.1 1.1 4.2.9.7-.1 2.2-.9 2.5-1.8.3-.9.3-1.6.2-1.8-.1-.2-.4-.3-.7-.5Z" />
      </svg>
    </a>
  );
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  function handleEnquiry(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const form = e.currentTarget;
    const data = new FormData(form);

    const message = `Hi BLAZBITE! I want to enquire about a website.

Name: ${data.get("name")}
Business Name: ${data.get("business")}
Phone: ${data.get("phone")}
Website Type: ${data.get("type")}
Project Details: ${data.get("details")}`;

    const whatsappUrl = `https://wa.me/917989089701?text=${encodeURIComponent(message)}`;

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    form.reset();
  }

  return (
    <main className="relative isolate min-h-screen overflow-hidden bg-[#070710] text-white">
      <CursorBackground />

      <div className="relative z-10">
        {/* NAVIGATION */}
        <nav className="sticky top-0 z-50 flex items-center justify-between border-b border-white/10 bg-[#070710]/90 px-6 py-5 backdrop-blur-xl md:px-16">
          <a
            href="#home"
            onClick={() => setMenuOpen(false)}
            className="flex items-center"
          >
            <img
              src="/blazbite-logo.png"
              alt="BLAZBITE Logo"
              className="h-16 w-auto object-contain scale-[1.5]"
            />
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

            {/* MOBILE HAMBURGER */}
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

          {/* MOBILE MENU */}
          {menuOpen && (
            <div className="absolute left-0 top-full flex w-full flex-col gap-6 border-b border-white/10 bg-[#0b0b18] px-6 py-8 text-gray-300 shadow-2xl md:hidden">
              <a href="#home" onClick={() => setMenuOpen(false)}>
                Home
              </a>
              <a href="#about" onClick={() => setMenuOpen(false)}>
                About
              </a>
              <a href="#services" onClick={() => setMenuOpen(false)}>
                Services
              </a>
              <a href="#work" onClick={() => setMenuOpen(false)}>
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
            YOUR VISION. OUR CREATION.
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
            BLAZBITE builds modern websites for the next generation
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
            ABOUT BLAZBITE
          </p>

          <h2 className="mt-6 max-w-4xl text-4xl font-bold leading-tight md:text-6xl">
            We believe every business deserves a powerful digital presence.
          </h2>

          <p className="mt-8 max-w-2xl text-lg leading-8 text-gray-400">
            BLAZBITE is a digital web development brand focused on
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

          <p className="mt-5 max-w-2xl leading-7 text-gray-400">
            Explore our website concepts, built to showcase creative
            design and modern digital experiences.
          </p>

          <div className="mt-12 grid gap-8 md:grid-cols-2">
            {/* THE NOIR */}
            <div className="overflow-hidden rounded-3xl border border-white/10 bg-[#10101b] transition duration-300 hover:-translate-y-2 hover:border-blue-400/50">
              <div className="relative h-64 overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1200&q=85"
                  alt="Premium restaurant interior concept"
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-700 hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <span className="absolute bottom-5 left-6 text-sm tracking-widest text-blue-300">
                  PROJECT 001 · RESTAURANT DEMO
                </span>
              </div>

              <div className="p-8">
                <h3 className="text-4xl font-bold md:text-5xl">
                  THE NOIR
                </h3>
                <p className="mt-5 leading-8 text-gray-400">
                  A premium restaurant website concept created by BLAZBITE,
                  combining elegant design with a modern digital experience.
                </p>
                <a
                  href="https://webnex-restaurant-demo.vercel.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-8 inline-block rounded-full border border-blue-300 px-8 py-4 transition hover:bg-blue-400 hover:text-black"
                >
                  View Live Project ↗
                </a>
              </div>
            </div>

            {/* IRONVAULT */}
            <div className="overflow-hidden rounded-3xl border border-white/10 bg-[#10101b] transition duration-300 hover:-translate-y-2 hover:border-orange-400/50">
              <div className="relative h-64 overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1200&q=85"
                  alt="Modern gym and fitness equipment concept"
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-700 hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <span className="absolute bottom-5 left-6 text-sm tracking-widest text-orange-300">
                  PROJECT 002 · FITNESS DEMO
                </span>
              </div>

              <div className="p-8">
                <h3 className="text-4xl font-bold md:text-5xl">
                  IRONVAULT
                </h3>
                <p className="mt-5 leading-8 text-gray-400">
                  A bold fitness website concept featuring modern gym
                  branding, training programs and membership plans.
                </p>
                <a
                  href="https://webnex-gym-demo.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-8 inline-block rounded-full border border-orange-300 px-8 py-4 transition hover:bg-orange-400 hover:text-black"
                >
                  View Live Project ↗
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* CONTACT + ENQUIRY FORM */}
        <section id="contact" className="px-6 py-28 md:px-20">
          <div className="mx-auto grid max-w-6xl gap-14 md:grid-cols-2">
            <div>
              <p className="text-sm tracking-[0.3em] text-blue-400">
                LET'S WORK TOGETHER
              </p>

              <h2 className="mt-6 text-5xl font-bold md:text-7xl">
                Have an idea?
                <span className="block text-blue-400">
                  Let's build it.
                </span>
              </h2>

              <p className="mt-7 max-w-xl leading-8 text-gray-400">
                Tell us about your project. BLAZBITE will help turn
                your vision into a powerful digital experience.
              </p>

              <div className="mt-10 space-y-4 text-gray-300">
                <p>✦ Modern Website Development</p>
                <p>✦ Creative Business Websites</p>
                <p>✦ Responsive Digital Experiences</p>
              </div>
            </div>

            <form
              onSubmit={handleEnquiry}
              className="space-y-5 rounded-3xl border border-white/10 bg-[#10101b] p-7 md:p-9"
            >
              <h3 className="text-2xl font-bold">
                Send an Enquiry
              </h3>

              <input
                name="name"
                required
                placeholder="Your Full Name"
                className="w-full rounded-xl border border-white/10 bg-white/5 px-5 py-4 text-white outline-none placeholder:text-gray-500 focus:border-blue-400"
              />

              <input
                name="business"
                placeholder="Business Name"
                className="w-full rounded-xl border border-white/10 bg-white/5 px-5 py-4 text-white outline-none placeholder:text-gray-500 focus:border-blue-400"
              />

              <input
                name="phone"
                type="tel"
                required
                placeholder="Phone Number"
                className="w-full rounded-xl border border-white/10 bg-white/5 px-5 py-4 text-white outline-none placeholder:text-gray-500 focus:border-blue-400"
              />

              <select
                name="type"
                required
                defaultValue=""
                className="w-full rounded-xl border border-white/10 bg-[#171725] px-5 py-4 text-white outline-none focus:border-blue-400"
              >
                <option value="" disabled>
                  Select Website Type
                </option>
                <option>Business Website</option>
                <option>Restaurant Website</option>
                <option>E-commerce Website</option>
                <option>Portfolio Website</option>
                <option>Other</option>
              </select>

              <textarea
                name="details"
                required
                rows={4}
                placeholder="Tell us about your project..."
                className="w-full resize-none rounded-xl border border-white/10 bg-white/5 px-5 py-4 text-white outline-none placeholder:text-gray-500 focus:border-blue-400"
              />

              <button
                type="submit"
                className="w-full rounded-full bg-blue-500 px-8 py-4 font-semibold transition hover:bg-blue-400 hover:scale-[1.02]"
              >
                Send Enquiry on WhatsApp ↗
              </button>
            </form>
          </div>
        </section>

        {/* FOOTER */}
        <footer className="flex flex-col justify-between gap-4 border-t border-white/10 px-6 py-8 text-sm text-gray-500 md:flex-row md:px-20">
          <p>© 2026 BLAZBITE. All rights reserved.</p>
          <p>Designed to build what's next.</p>
        </footer>
      </div>

      {/* FLOATING WHATSAPP BUTTON */}
      <WhatsAppFloat />
    </main>
  );
}
