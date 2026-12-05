import { Link } from "react-router-dom";

export default function CtaBand({ title, text, button }) {
  return (
    <section className="bg-ink px-5 py-16 text-center text-[#EFEAFF] md:px-16">
      <h2 className="text-3xl md:text-4xl">{title}</h2>
      {text && <p className="mb-6 mt-3">{text}</p>}
      <Link to="/contact" className="btn !bg-gold !text-ink">{button}</Link>
    </section>
  );
}