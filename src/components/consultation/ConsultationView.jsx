import { ArrowLeft, Printer, TrendingUp, AlertTriangle } from "lucide-react";
import ClinicalSummary from "../patient/ClinicalSummary";
import { fmtDateTime, riskColor, stypeColor } from "../../utils/helpers";

export default function ConsultationView({
  patient,
  consultation,
  doctor,
  onBack,
}) {
  if (!patient || !consultation) return <div>Consultation introuvable.</div>;
  const r = consultation.result;

  return (
    <div>
      <div className="no-print">
        <button
          onClick={onBack}
          className="mb-6 flex items-center gap-2 mono text-[11px] tracking-[0.2em] uppercase opacity-60 hover:opacity-100 transition"
        >
          <ArrowLeft size={14} /> Retour au dossier
        </button>
      </div>

      <div className="print-area">
        {/* PRINT HEADER */}
        <div className="hidden print:block mb-8 border-b-2 border-black pb-4">
          <div className="flex items-center justify-between">
            <div className="serif text-2xl font-medium">
              NEUROpredict · Rapport de consultation
            </div>
            <div className="mono text-xs">
              {fmtDateTime(consultation.date)}
            </div>
          </div>
        </div>

        {/* HEADER */}
        <div className="grid grid-cols-12 gap-6 mb-10 fade-up d1">
          <div className="col-span-12 lg:col-span-8">
            <div className="mono text-[10px] tracking-[0.2em] uppercase mb-3 opacity-60">
              ——— Consultation du {fmtDateTime(consultation.date)}
            </div>
            <h1 className="serif text-4xl md:text-5xl font-light leading-[0.95] tracking-tight">
              {patient.lastName.toUpperCase()}{" "}
              <span className="italic" style={{ color: "#c84b31" }}>
                {patient.firstName}
              </span>
            </h1>
            <div className="mt-3 flex flex-wrap gap-2 text-sm">
              <span
                className="chip"
                style={{ borderColor: "#1a2332", color: "#1a2332" }}
              >
                {patient.fileNumber}
              </span>
              <span
                className="chip"
                style={{ borderColor: "#1a2332", color: "#1a2332" }}
              >
                {patient.clinical.sex === "M" ? "Homme" : "Femme"} ·{" "}
                {consultation.clinical.age} ans
              </span>
              <span
                className="chip"
                style={{ borderColor: "#1a2332", color: "#1a2332" }}
              >
                Dr. {consultation.doctor.name}
              </span>
            </div>
          </div>
          <div className="col-span-12 lg:col-span-4 flex justify-end items-start no-print">
            <button
              onClick={() => window.print()}
              className="btn-ghost px-4 py-3 flex items-center gap-2 mono text-[11px] tracking-[0.2em] uppercase"
            >
              <Printer size={14} /> Export PDF
            </button>
          </div>
        </div>

        {/* MAIN RESULT */}
        <div className="grid grid-cols-12 gap-4 mb-8 fade-up d2">
          {/* STYPE Hero */}
          <div
            className="col-span-12 border-2 border-black p-6"
            style={{ background: "#1a2332", color: "#f4f1ea" }}
          >
            <div className="flex items-baseline justify-between mb-2">
              <span className="mono text-[10px] tracking-widest uppercase opacity-70">
                Classification OCSP
              </span>
              <span className="mono text-[11px] opacity-70">
                Confiance {r.stype_confidence}%
              </span>
            </div>
            <div className="flex items-baseline gap-4">
              <div
                className="serif text-7xl md:text-8xl font-medium leading-none"
                style={{
                  color: stypeColor(r.stype),
                  filter: "brightness(1.3)",
                }}
              >
                {r.stype}
              </div>
              <div className="flex-1 h-2 bg-white/10">
                <div
                  className="h-full"
                  style={{
                    background: stypeColor(r.stype),
                    filter: "brightness(1.3)",
                    width: `${r.stype_confidence}%`,
                  }}
                ></div>
              </div>
            </div>
            <p className="mt-4 text-sm opacity-85 leading-relaxed max-w-3xl">
              {r.stype_reasoning}
            </p>
          </div>

          <div className="col-span-6 border-2 border-black p-5">
            <div className="mono text-[10px] tracking-widest uppercase opacity-60 mb-2">
              Score sévérité
            </div>
            <div className="flex items-baseline gap-2">
              <span className="serif text-6xl font-light">
                {r.severity_score}
              </span>
              <span className="mono text-sm opacity-50">/10</span>
            </div>
            <div className="mt-3 h-1.5" style={{ background: "#1a233220" }}>
              <div
                className="h-full"
                style={{
                  background: "#1a2332",
                  width: `${r.severity_score * 10}%`,
                }}
              ></div>
            </div>
          </div>

          <div
            className="col-span-6 border-2 p-5"
            style={{
              borderColor: riskColor(r.mortality_risk),
              background: riskColor(r.mortality_risk) + "10",
            }}
          >
            <div className="mono text-[10px] tracking-widest uppercase opacity-60 mb-2">
              Risque mortalité
            </div>
            <div
              className="serif text-2xl md:text-3xl font-medium capitalize"
              style={{ color: riskColor(r.mortality_risk) }}
            >
              {r.mortality_risk}
            </div>
            <div
              className="mono text-3xl font-semibold mt-1"
              style={{ color: riskColor(r.mortality_risk) }}
            >
              {r.mortality_percent}%
            </div>
          </div>
        </div>

        {/* KEY FACTORS */}
        {r.key_factors?.length > 0 && (
          <div className="mb-6 border-2 border-black p-5 fade-up d3">
            <div className="flex items-center gap-2 mb-3">
              <TrendingUp size={14} />
              <span className="mono text-[11px] tracking-widest uppercase font-semibold">
                Facteurs cliniques clés
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              {r.key_factors.map((f, i) => (
                <span
                  key={i}
                  className="chip"
                  style={{
                    borderColor: "#1a2332",
                    background: "#1a2332",
                    color: "#f4f1ea",
                  }}
                >
                  {f}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* REASONING */}
        <div className="mb-6 fade-up d4">
          <div className="flex items-baseline gap-2 mb-3">
            <span className="mono text-[11px] tracking-widest uppercase font-semibold opacity-60">
              Raisonnement clinique IA
            </span>
            <div
              className="h-px flex-1"
              style={{ background: "#1a233230" }}
            ></div>
          </div>
          <p
            className="serif text-lg leading-relaxed italic"
            style={{ color: "#1a2332dd" }}
          >
            « {r.clinical_reasoning} »
          </p>
        </div>

        {/* RED FLAGS */}
        {r.red_flags?.length > 0 && (
          <div
            className="mb-6 border-2 p-5 fade-up d5"
            style={{ borderColor: "#c84b31", background: "#c84b3108" }}
          >
            <div className="flex items-center gap-2 mb-3">
              <AlertTriangle size={14} style={{ color: "#c84b31" }} />
              <span
                className="mono text-[11px] tracking-widest uppercase font-semibold"
                style={{ color: "#c84b31" }}
              >
                Red Flags
              </span>
            </div>
            <ul className="space-y-1.5">
              {r.red_flags.map((f, i) => (
                <li key={i} className="text-sm flex items-start gap-2">
                  <span
                    className="mono text-xs mt-0.5"
                    style={{ color: "#c84b31" }}
                  >
                    ▸
                  </span>
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* RECOMMENDATIONS */}
        {r.recommendations?.length > 0 && (
          <div className="mb-6 border-2 border-black p-5 fade-up d6">
            <div className="mono text-[11px] tracking-widest uppercase font-semibold mb-3">
              Recommandations
            </div>
            <ul className="space-y-2.5">
              {r.recommendations.map((rec, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="mono text-[10px] font-semibold mt-1 opacity-50">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-sm leading-relaxed">{rec}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* CLINICAL DATA USED */}
        <div className="fade-up d6 mb-8">
          <div className="mono text-[11px] tracking-widest uppercase font-semibold opacity-60 mb-3">
            Données cliniques utilisées
          </div>
          <ClinicalSummary c={consultation.clinical} />
        </div>

        {consultation.notes && (
          <div
            className="fade-up d6 border-l-4 pl-4 py-2"
            style={{ borderColor: "#1a2332" }}
          >
            <div className="mono text-[10px] tracking-widest uppercase opacity-60 mb-1">
              Notes du praticien
            </div>
            <p className="text-sm leading-relaxed">{consultation.notes}</p>
          </div>
        )}

        {/* PRINT FOOTER */}
        <div className="hidden print:block mt-10 pt-4 border-t border-black text-xs">
          <div className="flex justify-between">
            <span>
              Dr. {consultation.doctor.name} · {consultation.doctor.specialty}
            </span>
            <span>
              NEUROpredict CDSS · Document généré le{" "}
              {fmtDateTime(new Date().toISOString())}
            </span>
          </div>
          <p className="mt-2 opacity-60 text-[10px]">
            Cet outil d'aide à la décision ne se substitue pas au jugement
            clinique du praticien.
          </p>
        </div>
      </div>
    </div>
  );
}
