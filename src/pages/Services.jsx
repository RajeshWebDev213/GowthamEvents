import { Link } from "react-router-dom";
import {
  MessageCircle,
  ClipboardList,
  PartyPopper,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import ServiceCard from "../components/ServiceCard.jsx";
import { FUNCTIONS } from "../data/functions.js";

const steps = [
  {
    number: "01",
    title: "Consultation",
    text: "Share your celebration idea, preferred date, requirements and budget. We listen and understand your vision.",
    icon: MessageCircle,
  },
  {
    number: "02",
    title: "Planning",
    text: "We discuss the event concept, decoration ideas and arrangements to create a plan around your needs.",
    icon: ClipboardList,
  },
  {
    number: "03",
    title: "Celebration",
    text: "We coordinate the planned arrangements so you can relax and enjoy your special occasion.",
    icon: PartyPopper,
  },
];

export default function Services() {
  return (
    <>
      {/* Services Hero */}
      {/* <section className="relative overflow-hidden bg-navy py-14 text-white md:py-20">
        <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full border border-gold/10" />
        <div className="absolute -right-12 -top-12 h-56 w-56 rounded-full border border-gold/10" />

        <div className="section !py-0 relative z-10">
          <div className="mb-4 flex items-center gap-3">
            <span className="h-[2px] w-9 bg-gold" />
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-gold">
              What We Organize
            </span>
          </div>

          <h1 className="max-w-3xl text-4xl font-medium leading-tight md:text-6xl">
            Celebrations Designed
            <span className="font-serif italic text-gold">
              {" "}Around You.
            </span>
          </h1>

          <p className="mt-4 max-w-xl text-sm leading-7 text-white/70 md:text-base">
            Every occasion deserves special attention. Explore our
            event services and let us help make your celebrations
            beautiful, memorable and meaningful.
          </p>

          <Link
            to="/contact"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-gold px-7 py-3 text-sm font-bold text-navy transition-all hover:bg-white"
          >
            Discuss Your Event <ArrowRight size={16} />
          </Link>
        </div>
      </section> */}

      {/* Services Grid */}
      <section className="section !py-10 md:!py-14 bg-[#faf9f6]">
        <div className="mb-8 text-center">
          <div className="mb-3 flex items-center justify-center gap-3">
            <span className="h-[2px] w-9 bg-gold" />
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-brand">
              Our Expertise
            </span>
            <span className="h-[2px] w-9 bg-gold" />
          </div>

          <h2 className="text-3xl font-medium text-navy md:text-5xl">
            Events We
            <span className="font-serif italic text-brand">
              {" "}Specialize In.
            </span>
          </h2>

          <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-gray-600">
            From family celebrations to professional gatherings,
            discover the occasions we help bring to life.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FUNCTIONS.map((f) => (
            <ServiceCard key={f.name} {...f} />
          ))}
        </div>

        {/* Service Note */}
        <div className="mt-7 flex items-start gap-3 rounded-xl border border-[#e9e1d2] bg-white p-4 md:p-5">
          <CheckCircle2 className="mt-0.5 shrink-0 text-[#a18442]" size={20} />

          <p className="text-sm leading-6 text-gray-600">
            Looking for something different? Contact us to discuss
            your event requirements and explore a suitable arrangement.
          </p>
        </div>
      </section>

      {/* How It Works */}
      <section className="section !py-10 md:!py-14 bg-white">
        <div className="mb-8 text-center">
          <div className="mb-3 flex items-center justify-center gap-3">
            <span className="h-[2px] w-9 bg-gold" />
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-brand">
              Our Process
            </span>
            <span className="h-[2px] w-9 bg-gold" />
          </div>

          <h2 className="text-3xl font-medium text-navy md:text-5xl">
            Simple Planning.
            <span className="font-serif italic text-brand">
              {" "}Beautiful Results.
            </span>
          </h2>

          <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-gray-600">
            We keep the planning process simple and organized
            from the first conversation to the celebration.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <article
                key={step.number}
                className="group relative rounded-2xl border border-[#e9e1d2] bg-[#faf9f6] p-6 md:p-7 transition-all duration-300 hover:-translate-y-1 hover:border-gold hover:shadow-xl"
              >
                <div className="mb-5 flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-navy text-gold transition-all group-hover:bg-gold group-hover:text-navy">
                    <Icon size={23} />
                  </div>

                  <span className="font-serif text-4xl text-[#e1d7c3]">
                    {step.number}
                  </span>
                </div>

                <h3 className="text-xl font-semibold text-navy">
                  {step.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-gray-600">
                  {step.text}
                </p>

                <div className="mt-5 h-[2px] w-10 bg-gold transition-all duration-300 group-hover:w-full" />

                {index !== 2 && (
                  <span className="absolute -right-4 top-14 z-10 hidden text-2xl text-gold md:block">
                    →
                  </span>
                )}
              </article>
            );
          })}
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative overflow-hidden bg-navy">
        <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full border border-gold/10" />
        <div className="absolute -bottom-32 -left-20 h-80 w-80 rounded-full border border-gold/10" />

        <div className="section !py-12 md:!py-16 relative z-10 text-center text-white">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-gold">
            Let's Plan Something Special
          </span>

          <h2 className="mx-auto mt-4 max-w-3xl text-3xl font-medium leading-tight md:text-5xl">
            Your Event Deserves
            <span className="font-serif italic text-gold">
              {" "}The Perfect Touch.
            </span>
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-white/65">
            Not sure what arrangements you need? Tell us about
            your event, and let's discuss a plan that suits your vision.
          </p>

          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-gold px-8 py-3 text-sm font-bold text-navy transition-all hover:bg-white"
            >
              Request a Quote <ArrowRight size={16} />
            </Link>

            <a
              href="https://wa.me/918712121205"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/40 px-8 py-3 text-sm font-bold text-white transition-all hover:border-gold hover:bg-white/10"
            >
              <MessageCircle size={17} />
              WhatsApp Us
            </a>
          </div>
        </div>
      </section>
    </>
  );
}