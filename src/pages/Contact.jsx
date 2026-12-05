import { useState } from "react";
import { MapPin, Phone, Navigation } from "lucide-react";
import {
  FUNCTIONS,
  PHONE_DISPLAY,
  WHATSAPP_NUMBER,
} from "../data/functions.js";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    fn: FUNCTIONS[0].name,
    date: "",
    message: "",
  });

  const set = (k) => (e) =>
    setForm({ ...form, [k]: e.target.value });

  const submit = (e) => {
    e.preventDefault();

    const date = form.date
      ? form.date.split("-").reverse().join("/")
      : "Not decided";

    const text = `Hello Gowtham Events, I am ${form.name} (${form.phone}). Function: ${form.fn}. Date: ${date}. ${form.message}`;

    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`,
      "_blank",
      "noopener"
    );
  };

  const address =
    "1-37-72,Gowtham events, Salipet, Ramalingeswara Pet, Tenali, Andhra Pradesh 522201";

  const mapUrl = `https://www.google.com/maps?q=${encodeURIComponent(address)}&output=embed`;

  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(address)}`;

  const lbl = "flex flex-col gap-2 text-sm font-semibold text-gray-800";

  const field =
    "w-full min-h-[48px] rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm text-gray-900 placeholder:text-gray-500 outline-none transition-all duration-200 focus:border-amber-600 focus:ring-2 focus:ring-amber-600/20 hover:border-gray-400";

  return (
    <section className="section !py-10 md:!py-14">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8">
          <span className="label">Contact</span>

          <h1 className="mb-0 mt-2.5 text-4xl md:text-5xl">
            Let us plan your event.
          </h1>

          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-gray-600 md:text-base">
            Get in touch with us to discuss your event requirements.
            We would be happy to help you plan your special occasion.
          </p>
        </div>

        <div className="grid items-start gap-5 lg:grid-cols-2">
          {/* Contact Form */}
          <form
            onSubmit={submit}
            className="card flex flex-col gap-5 p-6 md:p-7"
          >
            <h2 className="text-xl font-semibold">
              Send an Enquiry
            </h2>

            <label className={lbl}>
              Name
              <input
                className={field}
                type="text"
                placeholder="Enter your name"
                required
                value={form.name}
                onChange={set("name")}
              />
            </label>

            <label className={lbl}>
              Phone
              <input
                className={field}
                type="tel"
                placeholder="Enter your phone number"
                required
                value={form.phone}
                onChange={set("phone")}
              />
            </label>

            <label className={lbl}>
              Function
              <select
                className={field}
                value={form.fn}
                onChange={set("fn")}
              >
                {FUNCTIONS.map((f) => (
                  <option key={f.name} value={f.name}>
                    {f.name}
                  </option>
                ))}
              </select>
            </label>

            <label className={lbl}>
              Event Date
              <input
                className={field}
                type="date"
                value={form.date}
                onChange={set("date")}
              />
            </label>

            <label className={lbl}>
              Message
              <textarea
                className={`${field} min-h-[120px] resize-y`}
                rows={4}
                placeholder="Tell us about your event..."
                value={form.message}
                onChange={set("message")}
              />
            </label>

            <button
              type="submit"
              className="btn w-full justify-center"
            >
              Send on WhatsApp
            </button>
          </form>

          {/* Contact Details and Map */}
          <div className="flex flex-col gap-5">
            <div className="card p-6 md:p-7">
              <h3 className="mb-4 text-xl font-semibold">
                Call or WhatsApp
              </h3>

              <div className="flex items-start gap-3">
                <Phone
                  className="mt-1 shrink-0 text-amber-700"
                  size={20}
                />

                <p className="text-sm leading-relaxed text-gray-700">
                  T. Gowtham, Event Organizer
                  <br />
                  {PHONE_DISPLAY}
                </p>
              </div>

              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noreferrer"
                className="btn mt-5 inline-flex"
              >
                Chat on WhatsApp
              </a>
            </div>

            {/* Location */}
            <div className="card p-6 md:p-7">
              <h3 className="mb-3 flex items-center gap-2 text-xl font-semibold">
                <MapPin className="text-amber-700" size={21} />
                Our Location
              </h3>

              <p className="mb-4 text-sm leading-relaxed text-gray-700">
                {address}
              </p>

              {/* Google Map */}
              <div className="w-full overflow-hidden rounded-xl border border-gray-200">
                <iframe
                  title="Gowtham Events Location - Tenali"
                  src={mapUrl}
                  width="100%"
                  height="300"
                  style={{ border: 0, display: "block" }}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>

              {/* Directions Button */}
              <a
                href={directionsUrl}
                target="_blank"
                rel="noreferrer"
                className="btn mt-4 inline-flex w-full items-center justify-center gap-2"
              >
                <Navigation size={18} />
                Get Directions
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}