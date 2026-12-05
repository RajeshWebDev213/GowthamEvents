export default function ServiceCard({ name, desc }) {
  return (
    <div className="card">
      <h3 className="text-[22px]">{name}</h3>
      <p className="leading-relaxed">{desc}</p>
    </div>
  );
}