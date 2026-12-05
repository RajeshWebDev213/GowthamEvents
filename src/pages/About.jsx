import { Link } from "react-router-dom";
import {
  Heart,
  ShieldCheck,
  Sparkles,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import hero from "../assets/hero.webp"


const values = [
  {
    title: "Perfection",
    text: "We pay attention to every detail to make your special occasions truly memorable.",
    icon: Sparkles,
    number: "01",
  },
  {
    title: "Transparency",
    text: "Clear communication, honest pricing and organized planning from beginning to end.",
    icon: ShieldCheck,
    number: "02",
  },
  {
    title: "Care",
    text: "Your vision is our priority. We take care of the arrangements while you enjoy the celebration.",
    icon: Heart,
    number: "03",
  },
];

export default function About() {
  return (
    <>
      {/* About Hero */}
      {/* <section className="relative overflow-hidden bg-navy py-8 text-white md:py-12">
        <div className="absolute -right-24 -top-24 h-64 w-64 rounded-full border border-gold/10" />
        <div className="absolute -right-12 -top-12 h-44 w-44 rounded-full border border-gold/10" />

        <div className="section !py-0 relative z-10">
          <div className="mb-3 flex items-center gap-3">
            <span className="h-[2px] w-9 bg-gold" />
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-gold">
              About Gowtham Events
            </span>
          </div>

          <h1 className="max-w-3xl text-3xl font-medium leading-tight md:text-5xl">
            We Turn Your Plans Into
            <span className="font-serif italic text-gold">
              {" "}Beautiful Celebrations.
            </span>
          </h1>

          <p className="mt-3 max-w-xl text-sm leading-6 text-white/70 md:leading-7">
            Every celebration has a story. We help bring yours to life
            with thoughtful planning, beautiful decorations and
            carefully organized events.
          </p>

          <Link
            to="/contact"
            className="mt-5 inline-flex items-center gap-2 rounded-full bg-gold px-6 py-2.5 text-sm font-bold text-navy transition-all hover:bg-white"
          >
            Plan Your Event <ArrowRight size={16} />
          </Link>
        </div>
      </section> */}

      {/* Company Introduction */}
      <section className="section !py-10 md:!py-14 bg-white">
        <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
          {/* Image */}
          <div className="relative">
            <img
              src={hero}
              alt="Beautiful event stage decoration by Gowtham Events"
              className="h-[320px] w-full rounded-2xl object-cover shadow-lg md:h-[420px]"
            />

            <div className="absolute -bottom-4 right-3 rounded-xl border border-gold/30 bg-navy px-5 py-4 text-white shadow-xl sm:-right-4">
              <p className="font-serif text-xl italic text-gold">
                Gowtham Events
              </p>
              <p className="mt-1 text-[10px] uppercase tracking-[0.2em] text-white/70">
                Creating Beautiful Memories
              </p>
            </div>
          </div>

          {/* Content */}
          <div className="pt-2 lg:pt-0">
            <div className="mb-4 flex items-center gap-3">
              <span className="h-[2px] w-9 bg-gold" />
              <span className="text-xs font-bold uppercase tracking-[0.25em] text-brand">
                Who We Are
              </span>
            </div>

            <h2 className="text-3xl font-medium leading-tight text-navy md:text-4xl">
              Making Every Occasion
              <span className="font-serif italic text-brand">
                {" "}Extra Special.
              </span>
            </h2>

            <p className="mt-4 text-sm leading-7 text-gray-600">
              Gowtham Events is led by T. Gowtham, an event organizer
              dedicated to creating beautiful and memorable celebrations.
              We organize marriages, receptions, sangeeth, mehandi,
              birthday celebrations and corporate functions.
            </p>

            <p className="mt-3 text-sm leading-7 text-gray-600">
              From planning and decoration to event arrangements,
              our focus is on understanding your ideas and helping
              transform them into a celebration you will remember.
            </p>

            {/* Highlights */}
            <div className="mt-5 flex flex-col gap-3">
              {[
                "Personalized event planning",
                "Beautiful decoration arrangements",
                "Attention to every detail",
                "Customer-focused service",
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <CheckCircle2 size={18} className="shrink-0 text-gold" />
                  <span className="text-sm font-medium text-navy">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="section !py-10 md:!py-14 bg-[#f8f6f1]">
        <div className="mb-8 text-center">
          <div className="mb-3 flex items-center justify-center gap-3">
            <span className="h-[2px] w-9 bg-gold" />
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-brand">
              What Matters To Us
            </span>
            <span className="h-[2px] w-9 bg-gold" />
          </div>

          <h2 className="text-3xl font-medium text-navy md:text-5xl">
            Our Core
            <span className="font-serif italic text-brand"> Values.</span>
          </h2>

          <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-gray-600">
            The principles that guide the way we plan,
            organize and deliver every celebration.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {values.map((v) => {
            const Icon = v.icon;

            return (
              <article
                key={v.title}
                className="group rounded-2xl border border-[#e9e1d2] bg-white p-6 md:p-7 transition-all duration-300 hover:-translate-y-1 hover:border-gold hover:shadow-xl"
              >
                <div className="mb-5 flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#f8f6f1] text-brand transition-all group-hover:bg-navy group-hover:text-gold">
                    <Icon size={24} />
                  </div>

                  <span className="font-serif text-3xl text-[#e1d7c3]">
                    {v.number}
                  </span>
                </div>

                <h3 className="text-xl font-semibold text-navy">
                  {v.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-gray-600">
                  {v.text}
                </p>

                <div className="mt-5 h-[2px] w-10 bg-gold transition-all duration-300 group-hover:w-full" />
              </article>
            );
          })}
        </div>
      </section>

      {/* Meet the Organizer */}
      <section className="section !py-10 md:!py-14 bg-white">
        <div className="mb-8 text-center">
          <div className="mb-3 flex items-center justify-center gap-3">
            <span className="h-[2px] w-9 bg-gold" />
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-brand">
              The Person Behind The Events
            </span>
            <span className="h-[2px] w-9 bg-gold" />
          </div>

          <h2 className="text-3xl font-medium text-navy md:text-5xl">
            Meet Your
            <span className="font-serif italic text-brand"> Organizer.</span>
          </h2>
        </div>

        <div className="mx-auto max-w-3xl">
          <div className="grid overflow-hidden rounded-2xl border border-[#e9e1d2] bg-[#f8f6f1] sm:grid-cols-2">
            {/* Profile Image */}
            <div className="flex min-h-[260px] items-center justify-center bg-[#e9e1d2]">
              <div className="text-center">
                <div className="mx-auto flex h-28 w-28 items-center justify-center rounded-full bg-navy font-serif text-4xl text-gold">
                  TG
                </div>

                <p className="mt-4 text-xs font-semibold uppercase tracking-[0.2em] text-navy/60">
                  Event Organizer
                </p>
              </div>
            </div>

            {/* Profile Details */}
            <div className="flex flex-col justify-center p-7 md:p-9">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-brand">
                Organizer
              </span>

              <h3 className="mt-2 font-serif text-3xl font-semibold text-navy">
                T. Gowtham
              </h3>

              <p className="mt-4 text-sm leading-7 text-gray-600">
                Dedicated to organizing meaningful celebrations
                and helping customers bring their event ideas to life.
              </p>

              <Link
                to="/contact"
                className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-brand transition-all hover:gap-4"
              >
                Get In Touch <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="section !py-12 md:!py-16 bg-navy text-center text-white">
        <span className="text-xs font-bold uppercase tracking-[0.25em] text-gold">
          Let's Create Something Special
        </span>

        <h2 className="mx-auto mt-4 max-w-2xl text-3xl font-medium md:text-5xl">
          Your Celebration Starts
          <span className="font-serif italic text-gold">
            {" "}With Us.
          </span>
        </h2>

        <p className="mx-auto mt-4 max-w-lg text-sm leading-7 text-white/65">
          Tell us about your plans. We would love to be part
          of your special occasion.
        </p>

        <Link
          to="/contact"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-gold px-8 py-3 text-sm font-bold text-navy transition-all hover:bg-white"
        >
          Contact Us <ArrowRight size={16} />
        </Link>
      </section>
    </>
  );
}