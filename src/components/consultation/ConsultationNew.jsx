import { useState } from "react";
import { ArrowLeft, FileText, Sparkles } from "lucide-react";
import Section from "../common/Section";
import LabeledTextarea from "../common/LabeledTextarea";
import ClinicalFields from "../patient/ClinicalFields";
import { EMPTY_CLINICAL } from "../../utils/constants";
import { uuid } from "../../utils/helpers";
import { callClaudeAI } from "../../utils/ai";

export default function ConsultationNew({
  patient,
  onSave,
  onCancel,
  doctor,
}) {
  const [clinical, setClinical] = useState(
    patient?.clinical || EMPTY_CLINICAL
  );
  const [notes, setNotes] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  if (!patient) return <div>Patient introuvable.</div>;

  const setC = (k, v) => setClinical((c) => ({ ...c, [k]: v }));

  const run = async () => {
    setLoading(true);
    setError("");
    try {
      const result = await callClaudeAI(clinical);
      const consultation = {
        id: uuid(),
        date: new Date().toISOString(),
        clinical: { ...clinical },
        notes,
        result,
        doctor: {
          name: doctor.name,
          email: doctor.email,
          specialty: doctor.specialty,
        },
      };
      onSave(consultation);
    } catch (e) {
      setError("Erreur IA : " + e.message);
      setLoading(false);
    }
  };

  return (
    <div>
      <button
        onClick={onCancel}
        className="mb-6 flex items-center gap-2 mono text-[11px] tracking-[0.2em] uppercase opacity-60 hover:opacity-100 transition"
      >
        <ArrowLeft size={14} /> Annuler
      </button>

      <div className="mb-10 fade-up d1">
        <div className="mono text-[10px] tracking-[0.2em] uppercase mb-3 opacity-60">
          ——— Nouvelle consultation · {patient.lastName} {patient.firstName}
        </div>
        <h1 className="serif text-4xl md:text-5xl font-light tracking-tight">
          Analyse{" "}
          <span className="italic" style={{ color: "#c84b31" }}>
            IA
          </span>{" "}
          en cours
        </h1>
        <p className="text-sm opacity-70 mt-2">
          Révisez les données cliniques actuelles avant de lancer le
          raisonnement de l'agent IA.
        </p>
      </div>

      <ClinicalFields clinical={clinical} setC={setC} />

      <Section
        title="Notes du praticien"
        index="F"
        icon={<FileText size={14} />}
      >
        <div className="col-span-2">
          <LabeledTextarea
            label="Observations cliniques"
            value={notes}
            onChange={setNotes}
            rows={4}
          />
        </div>
      </Section>

      {error && (
        <div
          className="mt-4 p-3 text-sm border-l-4"
          style={{
            borderColor: "#c84b31",
            background: "#c84b3110",
            color: "#7f1d1d",
          }}
        >
          {error}
        </div>
      )}

      <div className="flex gap-3 mt-10">
        <button
          onClick={run}
          disabled={loading}
          className="btn-primary flex-1 py-4 flex items-center justify-center gap-3"
        >
          {loading ? (
            <>
              <div className="w-4 h-4 rounded-full border-2 border-white border-t-transparent animate-spin"></div>
              <span className="mono text-[11px] tracking-[0.2em] uppercase">
                Agent IA en raisonnement...
              </span>
            </>
          ) : (
            <>
              <Sparkles size={16} />
              <span className="mono text-[11px] tracking-[0.2em] uppercase">
                Lancer l'analyse IA
              </span>
            </>
          )}
        </button>
        <button
          onClick={onCancel}
          disabled={loading}
          className="btn-ghost px-8 py-4 mono text-[11px] tracking-[0.2em] uppercase"
        >
          Annuler
        </button>
      </div>
    </div>
  );
}
