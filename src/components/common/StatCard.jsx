export default function StatCard({ label, value, icon, tone, d }) {
  const color =
    tone === "warn" ? "#c84b31" : tone === "ok" ? "#2d5a3d" : "#1a2332";
  return (
    <div
      className={`fade-up ${d || ""} border-2 border-black p-4 hover-lift`}
      style={{ background: "#f4f1ea" }}
    >
      <div className="flex items-center justify-between mb-2">
        <span className="mono text-[10px] tracking-widest uppercase opacity-60">
          {label}
        </span>
        <span style={{ color }}>{icon}</span>
      </div>
      <div className="serif text-3xl font-light" style={{ color }}>
        {value}
      </div>
    </div>
  );
}
