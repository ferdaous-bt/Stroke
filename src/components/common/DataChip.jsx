export default function DataChip({ label, value }) {
  return (
    <div className="border-2 border-black p-3" style={{ background: "#f4f1ea" }}>
      <div className="mono text-[9px] tracking-widest uppercase opacity-60 mb-1">
        {label}
      </div>
      <div className="text-base font-semibold">{value}</div>
    </div>
  );
}
