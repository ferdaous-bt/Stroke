export default function LabeledTextarea({ label, value, onChange, rows = 3 }) {
  return (
    <label className="block">
      <div className="mb-1.5">
        <span className="text-[13px] font-medium">{label}</span>
      </div>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        rows={rows}
        className="w-full px-3 py-2.5 border-2 border-black bg-transparent text-sm focus:outline-none focus:bg-white transition resize-none"
        style={{ borderRadius: 0, fontFamily: "inherit" }}
      />
    </label>
  );
}
