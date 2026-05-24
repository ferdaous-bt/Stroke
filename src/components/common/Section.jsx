export default function Section({ title, index, icon, children }) {
  return (
    <div className="mb-8 fade-up d2">
      <div className="flex items-center gap-3 mb-4">
        <span className="mono text-[10px] tracking-widest uppercase opacity-50">
          Section {index}
        </span>
        <div
          className="h-px flex-1"
          style={{ background: "#1a233240" }}
        ></div>
        <div className="flex items-center gap-2">
          <span style={{ color: "#c84b31" }}>{icon}</span>
          <span className="mono text-[11px] tracking-widest uppercase font-semibold">
            {title}
          </span>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">{children}</div>
    </div>
  );
}
