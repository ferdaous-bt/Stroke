import { ChevronRight } from "lucide-react";
import { fmtDate, riskColor, stypeColor } from "../../utils/helpers";

export default function ConsultationRow({ c, index, onView, onDelete }) {
  const r = c.result;
  return (
    <div
      className="border-2 border-black hover-lift"
      style={{ background: "#f4f1ea" }}
    >
      <button
        onClick={onView}
        className="w-full grid grid-cols-12 gap-3 px-4 py-4 text-left hover:bg-black hover:text-[#f4f1ea] transition group"
      >
        <div className="col-span-12 md:col-span-1 flex items-center">
          <span className="mono text-xs opacity-50">
            #{String(index + 1).padStart(3, "0")}
          </span>
        </div>
        <div className="col-span-6 md:col-span-3 flex items-center">
          <div>
            <div className="text-sm font-semibold">{fmtDate(c.date)}</div>
            <div className="mono text-[10px] opacity-60">
              {new Date(c.date).toLocaleTimeString("fr-FR", {
                hour: "2-digit",
                minute: "2-digit",
              })}
            </div>
          </div>
        </div>
        <div className="col-span-3 md:col-span-2 flex items-center">
          <span
            className="serif text-2xl font-medium"
            style={{ color: stypeColor(r?.stype) }}
          >
            {r?.stype || "—"}
          </span>
        </div>
        <div className="col-span-3 md:col-span-2 flex items-center">
          <span
            className="chip"
            style={{
              borderColor: riskColor(r?.mortality_risk),
              color: riskColor(r?.mortality_risk),
            }}
          >
            {r?.mortality_risk || "—"}
          </span>
        </div>
        <div className="col-span-6 md:col-span-2 flex items-center">
          <div>
            <div className="mono text-[10px] opacity-60 uppercase tracking-widest">
              Sévérité
            </div>
            <div className="mono text-sm font-semibold">
              {r?.severity_score ?? "—"}/10
            </div>
          </div>
        </div>
        <div className="col-span-6 md:col-span-2 flex items-center justify-end gap-2">
          <ChevronRight size={16} />
        </div>
      </button>
    </div>
  );
}
