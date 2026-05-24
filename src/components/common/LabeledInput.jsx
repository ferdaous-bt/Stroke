export default function LabeledInput({
  label,
  value,
  onChange,
  type = "text",
  unit,
  placeholder,
}) {
  return (
    <label className="block">
      <div className="flex items-baseline justify-between mb-1.5">
        <span className="text-[13px] font-medium">{label}</span>
        {unit && <span className="mono text-[10px] opacity-50">{unit}</span>}
      </div>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full px-3 py-2.5 border-2 border-black bg-transparent mono text-sm focus:outline-none focus:bg-white transition"
        style={{ borderRadius: 0 }}
      />
    </label>
  );
}
