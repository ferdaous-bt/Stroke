export default function LabeledSelect({ label, value, onChange, options }) {
  return (
    <label className="block">
      <div className="mb-1.5">
        <span className="text-[13px] font-medium">{label}</span>
      </div>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full px-3 py-2.5 border-2 border-black bg-transparent text-sm focus:outline-none focus:bg-white transition cursor-pointer"
        style={{ borderRadius: 0 }}
      >
        {options.map((o) => (
          <option key={o.v} value={o.v}>
            {o.l}
          </option>
        ))}
      </select>
    </label>
  );
}
