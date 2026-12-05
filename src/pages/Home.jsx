import { Link } from "react-router-dom";
import heroImage from "../assets/hero.webp";

import image1 from "../assets/Eimages/i1.png";
import image2 from "../assets/Eimages/i2.png";
import image3 from "../assets/Eimages/i3.png";

const phone = "+91 87121 21205";
const phoneLink = "tel:+918712121205";
const whatsappLink = "https://wa.me/918712121205";

const services = [
  { title: "Marriage", text: "Complete wedding planning, stage and decor." },
  { title: "Reception", text: "Stage, lighting and hosting for the evening." },
  { title: "Birthday Function", text: "Themed decor and entertainment for all ages." },
  { title: "Sangeeth", text: "Music night, stage and sound setup." },
  { title: "Mehandi", text: "Mehandi function decor and seating." },
  { title: "Corporate Events", text: "Launches, meets and company celebrations." },
];

const recentEvents = [
  { src: image1 },  
  {  src: image2 },
  {  src: image3 },
];

const testimonials = [
  {
    name: "Customer 1",
    event: "Wedding",
    rating: 5,
    quote:
      "The decoration and event arrangements were beautiful. Everything was organized perfectly, and our family had a wonderful experience.",
  },
  {
    name: "Customer 2",
    event: "Reception",
    rating: 5,
    quote:
      "Excellent stage decoration and lighting arrangements. The event looked elegant, and the overall coordination was smooth.",
  },
  {
    name: "Customer 3",
    event: "Birthday Celebration",
    rating: 5,
    quote:
      "The birthday decorations were amazing. The arrangements made the celebration special and memorable for everyone.",
  },
];

export default function Home() {
  return (
    <>
      {/* Hero Section */}
  <section className="relative flex min-h-[620px] items-center overflow-hidden md:min-h-[680px]">
  {/* Blurred background image */}
  <div
    className="absolute inset-0 scale-105 bg-cover bg-center blur-[3px]"
    style={{ backgroundImage: `url(${heroImage})` }}
  />

  <div className="absolute inset-0 bg-gradient-to-r from-[#171326]/90 via-[#171326]/65 to-[#171326]/20" />
  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/10" />

  <div className="section relative z-10 w-full py-20">
    <div className="max-w-3xl text-white">
      <div className="mb-6 flex items-center gap-3">
        <span className="h-[2px] w-10 bg-gold" />
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gold">
          Gowtham Events · Tenali
        </p>
      </div>

      <h1 className="max-w-3xl text-4xl font-medium leading-[1.15] tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
        Creating Moments.
        <br />
        <span className="font-serif italic text-gold">
          Making Memories.
        </span>
      </h1>

      <p className="mt-7 max-w-xl text-sm leading-7 text-white/85 md:text-base md:leading-8">
        From beautiful weddings to unforgettable celebrations, we bring
        your special occasions to life with thoughtful planning, stunning
        decorations and seamless execution.
      </p>

      <div className="mt-9 flex flex-wrap items-center gap-4">
        <Link
          to="/contact"
          className="inline-flex items-center justify-center rounded-full bg-gold px-7 py-3.5 text-sm font-bold text-navy transition-all duration-300 hover:-translate-y-1 hover:bg-white"
        >
          Plan Your Event →
        </Link>

        <Link
          to="/gallery"
          className="inline-flex items-center justify-center rounded-full border border-white/70 px-7 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:border-gold hover:bg-white/10"
        >
          Explore Gallery
        </Link>
      </div>

      <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-white/25 pt-6">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/60">
            Event Organizer
          </p>
          <p className="mt-1 text-sm font-semibold text-white">
            T. Gowtham
          </p>
        </div>

        <div className="hidden h-9 w-px bg-white/30 sm:block" />

        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/60">
            Call for Enquiries
          </p>
          <a
            href={phoneLink}
            className="mt-1 block text-sm font-semibold text-gold transition-colors hover:text-white"
          >
            {phone}
          </a>
        </div>

        <a
          href={whatsappLink}
          target="_blank"
          rel="noreferrer"
          className="rounded-full border border-white/40 px-5 py-2.5 text-xs font-bold text-white transition-all hover:border-gold hover:bg-gold hover:text-navy"
        >
          WhatsApp Us
        </a>
      </div>
    </div>
  </div>

  <div className="absolute bottom-8 right-8 hidden text-right text-white/60 md:block">
    <p className="text-[10px] uppercase tracking-[0.3em]">
      Every Celebration
    </p>
    <p className="mt-1 text-xs tracking-widest text-gold">
      Deserves Something Special
    </p>
  </div>
</section>

      {/* Services Section */}
      <section className="section bg-[#faf9f6]">
        <div className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <div className="mb-4 flex items-center gap-3">
              <span className="h-[2px] w-9 bg-gold" />
              <span className="text-xs font-bold uppercase tracking-[0.25em] text-brand">
                What We Offer
              </span>
            </div>

            <h2 className="max-w-xl text-3xl font-medium leading-tight text-navy md:text-5xl">
              Every Celebration,
              <span className="font-serif italic text-brand">
                {" "}Beautifully Planned.
              </span>
            </h2>

            <p className="mt-4 max-w-lg text-sm leading-7 text-gray-600">
              From intimate gatherings to grand celebrations, we create
              memorable experiences with thoughtful planning and beautiful
              execution.
            </p>
          </div>

          <Link
            to="/services"
            className="inline-flex items-center gap-2 text-sm font-bold text-brand transition-all hover:gap-4"
          >
            Explore All Services <span>→</span>
          </Link>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, index) => (
            <article
              key={s.title}
              className="group relative overflow-hidden rounded-2xl border border-[#e9e4da] bg-white p-7 transition-all duration-300 hover:-translate-y-2 hover:border-gold hover:shadow-xl"
            >
              <div className="mb-7 flex items-center justify-between">
                <span className="font-serif text-4xl text-[#d8c8a4] transition-colors group-hover:text-gold">
                  {String(index + 1).padStart(2, "0")}
                </span>

            
              </div>

              <h3 className="text-xl font-semibold text-navy transition-colors group-hover:text-brand">
                {s.title}
              </h3>

              <p className="mt-3 min-h-[48px] text-sm leading-7 text-gray-600">
                {s.text}
              </p>

              <div className="mt-7 h-[2px] w-10 bg-gold transition-all duration-300 group-hover:w-full" />
            </article>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-5 rounded-2xl bg-navy px-7 py-8 text-center text-white md:flex-row md:px-10 md:text-left">
          <div>
            <h3 className="text-xl font-semibold md:text-2xl">
              Have something special in mind?
            </h3>
            <p className="mt-2 text-sm text-white/70">
              Let's discuss your ideas and make your celebration unforgettable.
            </p>
          </div>

          <Link
            to="/contact"
            className="shrink-0 rounded-full bg-gold px-7 py-3 text-sm font-bold text-navy transition-all hover:bg-white"
          >
            Discuss Your Event →
          </Link>
        </div>
      </section>

      {/* Recent Events Section */}
      <section className="section bg-white">
        <div className="mb-8 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <div className="mb-4 flex items-center gap-3">
              <span className="h-[2px] w-9 bg-gold" />
              <span className="text-xs font-bold uppercase tracking-[0.25em] text-brand">
                Our Work
              </span>
            </div>

            <h2 className="text-3xl font-medium leading-tight text-navy md:text-5xl">
              Moments We've
              <span className="font-serif italic text-brand">
                {" "}Made Special.
              </span>
            </h2>

            <p className="mt-4 max-w-xl text-sm leading-7 text-gray-600">
              A glimpse of the celebrations, beautiful decorations and
              unforgettable experiences we've helped create.
            </p>
          </div>

          <Link
            to="/gallery"
            className="inline-flex items-center gap-2 text-sm font-bold text-brand transition-all hover:gap-4"
          >
            View Full Gallery <span>→</span>
          </Link>
        </div>

        {/* Event Images Only */}
        <div className="grid gap-5 sm:grid-cols-2 md:grid-cols-3">
          {recentEvents.map((event, index) => (
            <article
              key={event.title}
              className="group relative overflow-hidden rounded-2xl bg-[#f5f2ec]"
            >
              <div className="relative aspect-[4/5] overflow-hidden">
                <img
                  src={event.src}
                  alt={`${event.title} by Gowtham Events`}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
            </article>
          ))}
        </div>

        <div className="mt-8 text-center">
          <p className="text-sm text-gray-500">
            Every event tells a story. Let us help create yours.
          </p>

          <Link
            to="/contact"
            className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-brand hover:text-amber-700"
          >
            Plan Your Celebration <span>→</span>
          </Link>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="section bg-[#f8f6f1]">
        <div className="mb-12 text-center">
          <div className="mb-4 flex items-center justify-center gap-3">
            <span className="h-[2px] w-9 bg-gold" />
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-brand">
              Client Experiences
            </span>
            <span className="h-[2px] w-9 bg-gold" />
          </div>

          <h2 className="text-3xl font-medium text-navy md:text-5xl">
            Words That
            <span className="font-serif italic text-brand">
              {" "}Make Us Proud.
            </span>
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-gray-600">
            Every celebration is special to us. Here's what our customers have
            to say about their experiences.
          </p>
        </div>

        <div className="mx-auto mb-10 flex w-fit flex-col items-center rounded-2xl border border-[#e9e1d2] bg-white px-10 py-5 shadow-sm">
          <div className="flex gap-1 text-gold">
            {[1, 2, 3, 4, 5].map((star) => (
              <span key={star} className="text-2xl">
                ★
              </span>
            ))}
          </div>

          <p className="mt-2 text-2xl font-bold text-navy">5.0 / 5</p>

          <p className="mt-1 text-xs text-gray-500">
            Sample rating display
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((t) => (
            <article
              key={t.name}
              className="group rounded-2xl border border-[#e9e1d2] bg-white p-7 transition-all duration-300 hover:-translate-y-2 hover:border-gold hover:shadow-xl"
            >
              <div className="flex items-center justify-between">
                <div className="flex gap-1 text-lg text-gold">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <span key={star}>
                      {star <= t.rating ? "★" : "☆"}
                    </span>
                  ))}
                </div>

                <span className="font-serif text-4xl text-[#e8dfce]">
                  "
                </span>
              </div>

              <blockquote className="mt-5 min-h-[120px] text-sm leading-7 text-gray-600">
                {t.quote}
              </blockquote>

              <div className="my-6 h-px bg-[#eee9df]" />

              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-navy text-sm font-bold text-gold">
                  {t.name.charAt(0).toUpperCase()}
                </div>

                <div>
                  <h3 className="text-sm font-bold text-navy">{t.name}</h3>
                  <p className="mt-1 text-xs text-gray-500">{t.event}</p>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-sm text-gray-600">
            Ready to create beautiful memories with us?
          </p>

          <Link
            to="/contact"
            className="mt-5 inline-flex items-center gap-2 rounded-full bg-navy px-7 py-3.5 text-sm font-bold text-white transition-all hover:bg-brand"
          >
            Plan Your Event →
          </Link>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative overflow-hidden bg-[#171326]">
        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full border border-gold/10" />
        <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full border border-gold/10" />
        <div className="absolute -bottom-40 -left-20 h-96 w-96 rounded-full border border-gold/10" />

        <div className="section relative z-10 py-20 text-center md:py-28">
          <div className="mb-6 flex items-center justify-center gap-3">
            <span className="h-[2px] w-9 bg-gold" />
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-gold">
              Let's Celebrate Together
            </span>
            <span className="h-[2px] w-9 bg-gold" />
          </div>

          <h2 className="mx-auto max-w-3xl text-3xl font-medium leading-tight text-white md:text-5xl lg:text-6xl">
            Your Special Day.
            <br />
            <span className="font-serif italic text-gold">
              Our Perfect Planning.
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-white/65 md:text-base">
            Every beautiful celebration starts with an idea. Share yours with
            us, and let's turn your special moments into unforgettable memories.
          </p>

          <div className="mt-9 flex flex-wrap justify-center gap-4">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-gold px-8 py-4 text-sm font-bold text-navy transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-lg"
            >
              Plan Your Event <span>→</span>
            </Link>

            <a
              href={whatsappLink}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center rounded-full border border-white/40 px-8 py-4 text-sm font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:border-gold hover:bg-white/10"
            >
              Chat on WhatsApp
            </a>
          </div>

          <div className="mx-auto mt-14 flex max-w-xl flex-col items-center justify-center gap-4 border-t border-white/15 pt-8 sm:flex-row sm:gap-10">
            <div>
              <p className="text-[10px] uppercase tracking-[0.2em] text-white/45">
                Call Us
              </p>
              <a
                href={phoneLink}
                className="mt-2 block text-sm font-semibold text-gold hover:text-white"
              >
                {phone}
              </a>
            </div>

            <div className="hidden h-9 w-px bg-white/20 sm:block" />

            <div>
              <p className="text-[10px] uppercase tracking-[0.2em] text-white/45">
                Location
              </p>
              <p className="mt-2 text-sm font-semibold text-white">
                Tenali, Andhra Pradesh
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}