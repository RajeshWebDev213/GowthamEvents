import { Link } from "react-router-dom";
import {
  MapPin,
  Phone,
  MessageCircle,
  ArrowUpRight,
} from "lucide-react";

const links = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About Us" },
  { to: "/services", label: "Our Services" },
  { to: "/gallery", label: "Gallery" },
  { to: "/contact", label: "Contact Us" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t-2 border-gold bg-navy text-white">

      {/* Main Footer */}
      <div className="section py-14 md:py-16">

        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">

          {/* Company Information */}
          <div className="lg:col-span-2">

            <Link to="/" className="inline-flex items-center gap-3">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-gold font-serif text-lg font-bold text-navy">
                GE
              </span>

              <span>
                <span className="block font-serif text-2xl font-bold tracking-wide">
                  GOWTHAM EVENTS
                </span>
                <span className="mt-1 block text-[10px] uppercase tracking-[0.3em] text-gold">
                  Creating Beautiful Memories
                </span>
              </span>
            </Link>

            <p className="mt-6 max-w-md text-sm leading-7 text-white/65">
              We make every celebration special with thoughtful planning,
              beautiful decorations and memorable event experiences.
              From weddings to birthdays, we help turn your ideas into reality.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">

              <a
                href="https://wa.me/918712121205"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-gold px-5 py-2.5 text-sm font-bold text-navy transition-all hover:bg-white"
              >
                <MessageCircle size={16} />
                WhatsApp Us
                <ArrowUpRight size={14} />
              </a>

              <a
                href="tel:+918712121205"
                className="inline-flex items-center gap-2 rounded-full border border-white/30 px-5 py-2.5 text-sm font-semibold text-white transition-all hover:border-gold hover:text-gold"
              >
                <Phone size={16} />
                Call Us
              </a>

            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-6 text-sm font-bold uppercase tracking-[0.2em] text-gold">
              Quick Links
            </h3>

            <nav className="flex flex-col gap-4 text-sm text-white/70">
              {links.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className="w-fit transition-all hover:translate-x-1 hover:text-gold"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Contact Information */}
          <div>
            <h3 className="mb-6 text-sm font-bold uppercase tracking-[0.2em] text-gold">
              Get In Touch
            </h3>

            <div className="flex flex-col gap-5 text-sm text-white/70">

              <div className="flex items-start gap-3">
                <Phone size={18} className="mt-0.5 shrink-0 text-gold" />
                <div>
                  <p className="mb-1 text-xs text-white/45">
                    Event Organizer
                  </p>
                  <p className="font-semibold text-white">
                    T. Gowtham
                  </p>
                  <a
                    href="tel:+918712121205"
                    className="mt-1 block hover:text-gold"
                  >
                    +91 87121 21205
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin size={18} className="mt-0.5 shrink-0 text-gold" />
                <div>
                  <p className="mb-1 text-xs text-white/45">
                    Our Location
                  </p>
                  <p className="leading-6">
                    1-37-72, Salipet, Ramalingeswara Pet,
                    Tenali, Andhra Pradesh 522201
                  </p>
                  <a
                    href="https://www.google.com/maps/search/?api=1&query=1-37-72%2C+Salipet%2C+Ramalingeswara+Pet%2C+Tenali%2C+Andhra+Pradesh+522201"
                    target="_blank"
                    rel="noreferrer"
                    className="mt-2 inline-flex items-center gap-1 font-semibold text-gold hover:text-white"
                  >
                    Get Directions <ArrowUpRight size={13} />
                  </a>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-white/10">

        <div className="section flex flex-col items-center justify-between gap-3 py-5 text-center text-xs text-white/50 sm:flex-row">

          <p>
            © {year} Gowtham Events. All rights reserved.
          </p>

          <p>
            Designed to make every celebration special.
          </p>

        </div>

      </div>

    </footer>
  );
}