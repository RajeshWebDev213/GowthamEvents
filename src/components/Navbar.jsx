import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X, ArrowUpRight } from "lucide-react";

const links = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/gallery", label: "Gallery" },
  { to: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const close = () => setOpen(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[#e9e2d5] bg-[#faf9f6]/95 shadow-sm backdrop-blur-md">

      <div className="flex min-h-[76px] items-center justify-between gap-4 px-5 lg:px-16">

        {/* Logo */}
        <Link
          to="/"
          onClick={close}
          className="group flex shrink-0 items-center gap-3"
        >
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#171326] font-serif text-lg font-bold text-[#d8bd70] transition-transform duration-300 group-hover:rotate-12">
            GE
          </span>

          <span>
            <span className="block font-serif text-lg font-bold tracking-wide text-[#171326] sm:text-xl">
              GOWTHAM EVENTS
            </span>

            <span className="mt-0.5 block text-[9px] font-semibold uppercase tracking-[0.3em] text-[#a18442]">
              Creating Beautiful Memories
            </span>
          </span>
        </Link>

        {/* Mobile Menu Button */}
        <button
          type="button"
          className="flex h-10 w-10 items-center justify-center rounded-lg text-[#171326] transition-colors hover:bg-[#eee9df] lg:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={25} /> : <Menu size={25} />}
        </button>

        {/* Navigation */}
        <nav
          className={`absolute left-0 right-0 top-full flex-col gap-1 border-b border-[#e9e2d5] bg-[#faf9f6] px-5 pb-6 pt-4 shadow-lg transition-all duration-300 lg:static lg:flex lg:flex-row lg:items-center lg:gap-8 lg:border-0 lg:bg-transparent lg:p-0 lg:shadow-none ${
            open ? "flex" : "hidden"
          }`}
        >
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === "/"}
              onClick={close}
              className={({ isActive }) =>
                `group relative py-2 text-[14px] font-medium transition-colors duration-200 ${
                  isActive
                    ? "text-[#a18442]"
                    : "text-[#393543] hover:text-[#a18442]"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {link.label}

                  <span
                    className={`absolute bottom-0 left-0 h-[2px] bg-[#c5a653] transition-all duration-300 ${
                      isActive ? "w-full" : "w-0 group-hover:w-full"
                    }`}
                  />
                </>
              )}
            </NavLink>
          ))}

         
        </nav>

      </div>
    </header>
  );
}