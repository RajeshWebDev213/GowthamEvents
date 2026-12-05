import { useState } from "react";
import { Link } from "react-router-dom";
import { X, ArrowUpRight, Camera, Play } from "lucide-react";

import image1 from "../assets/Eimages/i1.webp";
import image2 from "../assets/Eimages/i2.webp";
import image3 from "../assets/Eimages/i3.webp";
import image4 from "../assets/Eimages/i4.webp";
import image5 from "../assets/Eimages/i5.webp";
import image6 from "../assets/Eimages/i6.webp";
import image7 from "../assets/Eimages/i7.webp";
import image8 from "../assets/Eimages/i8.webp";
import image9 from "../assets/Eimages/i9.webp";
import image10 from "../assets/Eimages/i10.webp";

import video1 from "../assets/Evideos/v1.mp4";
import video2 from "../assets/Evideos/v2.mp4";
import video3 from "../assets/Evideos/v3.mp4";

const galleryItems = [
  {
    id: 1,
    type: "image",
    src: image1,
    alt: "Wedding celebration entry arrangements by Gowtham Events",
  },
  {
    id: 2,
    type: "image",
    src: image2,
    alt: "Grand wedding entry with special effects by Gowtham Events",
  },
  {
    id: 3,
    type: "image",
    src: image3,
    alt: "Wedding event entry arrangements in Tenali",
  },
  {
    id: 4,
    type: "image",
    src: image4,
    alt: "Special effects for wedding celebrations by Gowtham Events",
  },
  {
    id: 5,
    type: "image",
    src: image5,
    alt: "Reception grand entry arrangements by Gowtham Events",
  },
  {
    id: 6,
    type: "image",
    src: image6,
    alt: "Celebration entry effects at a special event",
  },
  {
    id: 7,
    type: "image",
    src: image7,
    alt: "Wedding celebration special effects in Tenali",
  },
  {
    id: 8,
    type: "image",
    src: image8,
    alt: "Event entry arrangements by Gowtham Events",
  },
  {
    id: 9,
    type: "image",
    src: image9,
    alt: "Special event entry setup for a wedding celebration",
  },
  {
    id: 10,
    type: "image",
    src: image10,
    alt: "Wedding and celebration entry effects by Gowtham Events",
  },
  {
    id: 11,
    type: "video",
    src: video1,
    title: "Wedding entry special effects",
  },
  {
    id: 12,
    type: "video",
    src: video2,
    title: "Celebration entry effects",
  },
  {
    id: 13,
    type: "video",
    src: video3,
    title: "Gowtham Events special effects showcase",
  },
];

export default function Gallery() {
  const [selected, setSelected] = useState(null);

  return (
    <>
      {/* Gallery Hero */}
      {/* <section className="relative overflow-hidden bg-navy py-14 text-white md:py-20">
        <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full border border-gold/10" />
        <div className="absolute -right-12 -top-12 h-56 w-56 rounded-full border border-gold/10" />

        <div className="section !py-0 relative z-10">
          <div className="mb-4 flex items-center gap-3">
            <span className="h-[2px] w-9 bg-gold" />

            <span className="text-xs font-bold uppercase tracking-[0.25em] text-gold">
              Our Portfolio
            </span>
          </div>

          <h1 className="max-w-3xl text-4xl font-medium leading-tight md:text-6xl">
            Every Picture
            <span className="font-serif italic text-gold">
              {" "}Tells a Story.
            </span>
          </h1>

          <p className="mt-4 max-w-xl text-sm leading-7 text-white/70 md:text-base">
            Explore our event gallery and discover the beautiful
            decorations, special moments and celebrations that
            inspire us to create unforgettable experiences.
          </p>

          <div className="mt-5 flex items-center gap-3 text-sm text-gold">
            <Camera size={19} />
            <span>Celebrations • Decorations • Memories</span>
          </div>
        </div>
      </section> */}

      {/* Gallery Section */}
      <section className="section !py-10 md:!py-14 bg-[#faf9f6]">
        {/* Heading */}
        <div className="mb-8 text-center">
          <div className="mb-3 flex items-center justify-center gap-3">
            <span className="h-[2px] w-9 bg-gold" />

            <span className="text-xs font-bold uppercase tracking-[0.25em] text-brand">
              Explore Our Work
            </span>

            <span className="h-[2px] w-9 bg-gold" />
          </div>

          <h2 className="text-3xl font-medium text-navy md:text-5xl">
            Moments Made
            <span className="font-serif italic text-brand">
              {" "}Memorable.
            </span>
          </h2>

          <p className="mt-3 text-sm leading-7 text-gray-600">
            A collection of celebrations and special occasions.
          </p>
        </div>

        {/* Images and Videos Grid */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {galleryItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelected(item)}
              aria-label={`View gallery ${item.type}`}
              className="group relative h-[300px] overflow-hidden rounded-2xl bg-[#e9e1d2] text-left shadow-sm transition-all duration-300 hover:shadow-xl sm:h-[340px]"
            >
              {item.type === "image" ? (
                <img
                  src={item.src}
                  alt="Gowtham Events celebration"
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              ) : (
                <>
                  <video
                    src={item.src}
                    muted
                    loop
                    autoPlay
                    playsInline
                    preload="metadata"
                    className="h-full w-full object-cover"
                  />

                  <div className="absolute inset-0 flex items-center justify-center bg-black/10 transition-colors group-hover:bg-black/30">
                    {/* <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white/90 text-navy shadow-lg transition-transform duration-300 group-hover:scale-110">
                      <Play size={24} fill="currentColor" />
                    </span> */}
                  </div>
                </>
              )}

              {/* Hover Indicator */}
              <div className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/80 text-navy opacity-0 shadow-md backdrop-blur-sm transition-all duration-300 group-hover:opacity-100">
                <ArrowUpRight size={20} />
              </div>
            </button>
          ))}
        </div>

        {/* Gallery Count */}
        <p className="mt-6 text-center text-xs text-gray-500">
          {galleryItems.length} Gallery Memories
        </p>
      </section>

      {/* Image / Video Lightbox */}
      {selected && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-4 md:p-8"
          onClick={() => setSelected(null)}
        >
          <button
            type="button"
            aria-label="Close gallery"
            onClick={() => setSelected(null)}
            className="absolute right-5 top-5 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white transition-colors hover:bg-gold hover:text-navy"
          >
            <X size={23} />
          </button>

          {selected.type === "image" ? (
            <img
              src={selected.src}
              alt="Gowtham Events celebration"
              onClick={(e) => e.stopPropagation()}
              className="max-h-[85vh] max-w-full rounded-xl object-contain shadow-2xl"
            />
          ) : (
            <video
              key={selected.src}
              src={selected.src}
              controls
              autoPlay
              playsInline
              onClick={(e) => e.stopPropagation()}
              className="max-h-[85vh] max-w-full rounded-xl shadow-2xl"
            />
          )}
        </div>
      )}

      {/* Final CTA */}
      <section className="relative overflow-hidden bg-navy">
        <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full border border-gold/10" />
        <div className="absolute -bottom-32 -left-20 h-80 w-80 rounded-full border border-gold/10" />

        <div className="section !py-12 md:!py-16 relative z-10 text-center text-white">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-gold">
            Your Story Starts Here
          </span>

          <h2 className="mx-auto mt-4 max-w-3xl text-3xl font-medium md:text-5xl">
            Let's Create
            <span className="font-serif italic text-gold">
              {" "}Your Memories.
            </span>
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-white/65">
            Planning a special occasion? Let us help turn your
            ideas into a beautiful celebration.
          </p>

          <Link
            to="/contact"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-gold px-8 py-3 text-sm font-bold text-navy transition-all hover:bg-white"
          >
            Plan Your Event <ArrowUpRight size={17} />
          </Link>
        </div>
      </section>
    </>
  );
}