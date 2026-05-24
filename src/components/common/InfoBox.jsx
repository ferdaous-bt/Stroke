export default function InfoBox({ title, children }) {
  return (
    <div className="border-2 border-black p-5" style={{ background: "#f4f1ea" }}>
      <div className="mono text-[10px] tracking-widest uppercase opacity-60 mb-3">
        {title}
      </div>
      <div className="space-y-2">{children}</div>
    </div>
  );
}

export function InfoRow({ label, value }) {
  return (
    <div className="flex justify-between gap-4 text-sm">
      <span className="opacity-60">{label}</span>
      <span className="font-medium text-right">{value}</span>
    </div>
  );
}
