import { useState } from "react";
import {
  ArrowLeft,
  Sparkles,
  Edit3,
  Trash2,
  Calendar,
} from "lucide-react";
import InfoBox, { InfoRow } from "../common/InfoBox";
import ClinicalSummary from "./ClinicalSummary";
import ConsultationRow from "../consultation/ConsultationRow";
import { fmtDate } from "../../utils/helpers";

export default function PatientDetail({
  patient,
  consultations,
  onEdit,
  onDelete,
  onNewConsultation,
  onDeleteConsultation,
  go,
}) {
  const [confirmDel, setConfirmDel] = useState(false);

  if (!patient) return <div>Patient introuvable.</div>;

  return (
    <div>
      <button
        onClick={() => go("dashboard")}
        className="mb-6 flex items-center gap-2 mono text-[11px] tracking-[0.2em] uppercase opacity-60 hover:opacity-100 transition no-print"
      >
        <ArrowLeft size={14} /> Retour aux patients
      </button>

      {/* HEADER */}
      <div className="grid grid-cols-12 gap-6 mb-12 fade-up d1">
        <div className="col-span-12 lg:col-span-8">
          <div className="mono text-[10px] tracking-[0.2em] uppercase mb-3 opacity-60">
            ——— Dossier n° {patient.fileNumber}
          </div>
          <h1 className="serif text-5xl md:text-6xl font-light leading-[0.95] tracking-tight">
            {patient.lastName.toUpperCase()}
            <br />
            <span className="italic" style={{ color: "#c84b31" }}>
              {patient.firstName}
            </span>
          </h1>
          <div className="mt-4 flex flex-wrap gap-3 text-sm">
            <span
              className="chip"
              style={{ borderColor: "#1a2332", color: "#1a2332" }}
            >
              {patient.clinical.sex === "M" ? "Homme" : "Femme"} ·{" "}
              {patient.clinical.age} ans
            </span>
            {patient.birthDate && (
              <span
                className="chip"
                style={{ borderColor: "#1a2332", color: "#1a2332" }}
              >
                Né(e) le {fmtDate(patient.birthDate)}
              </span>
            )}
            <span
              className="chip"
              style={{ borderColor: "#1a2332", color: "#1a2332" }}
            >
              Créé le {fmtDate(patient.createdAt)}
            </span>
          </div>
        </div>
        <div className="col-span-12 lg:col-span-4 flex flex-wrap gap-2 items-start justify-end no-print">
          <button
            onClick={onNewConsultation}
            className="btn-primary px-4 py-3 flex items-center gap-2 mono text-[11px] tracking-[0.2em] uppercase"
          >
            <Sparkles size={14} /> Nouvelle consult.
          </button>
          <button
            onClick={onEdit}
            className="btn-ghost px-4 py-3 flex items-center gap-2 mono text-[11px] tracking-[0.2em] uppercase"
          >
            <Edit3 size={14} /> Modifier
          </button>
          <button
            onClick={() => setConfirmDel(true)}
            className="btn-danger px-4 py-3 flex items-center gap-2 mono text-[11px] tracking-[0.2em] uppercase"
          >
            <Trash2 size={14} /> Supprimer
          </button>
        </div>
      </div>

      {confirmDel && (
        <div
          className="mb-6 p-4 border-2 flex items-center justify-between flex-wrap gap-3"
          style={{ borderColor: "#7f1d1d", background: "#7f1d1d10" }}
        >
          <span className="text-sm" style={{ color: "#7f1d1d" }}>
            <strong>Supprimer ce dossier ?</strong> Cette action supprimera
            également toutes les consultations liées.
          </span>
          <div className="flex gap-2">
            <button
              onClick={() => setConfirmDel(false)}
              className="px-4 py-2 mono text-[11px] tracking-[0.15em] uppercase border-2 border-black"
            >
              Annuler
            </button>
            <button
              onClick={onDelete}
              className="px-4 py-2 mono text-[11px] tracking-[0.15em] uppercase"
              style={{ background: "#7f1d1d", color: "#f4f1ea" }}
            >
              Confirmer
            </button>
          </div>
        </div>
      )}

      {/* INFO */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12 fade-up d2">
        <InfoBox title="Contact">
          <InfoRow label="Téléphone" value={patient.phone || "—"} />
          <InfoRow label="Adresse" value={patient.address || "—"} />
        </InfoBox>
        <InfoBox title="Antécédents">
          <InfoRow label="Historique" value={patient.history || "Aucun"} />
          <InfoRow label="Allergies" value={patient.allergies || "Aucune"} />
        </InfoBox>
      </div>

      {/* CLINICAL SUMMARY */}
      <div className="mb-12 fade-up d3">
        <div className="flex items-baseline gap-4 mb-6">
          <span className="mono text-xs opacity-60">02</span>
          <h2 className="serif text-2xl md:text-3xl font-light">
            Données cliniques
          </h2>
        </div>
        <ClinicalSummary c={patient.clinical} />
      </div>

      {/* CONSULTATION HISTORY */}
      <div className="fade-up d4">
        <div className="flex items-baseline justify-between gap-4 mb-6">
          <div className="flex items-baseline gap-4">
            <span className="mono text-xs opacity-60">03</span>
            <h2 className="serif text-2xl md:text-3xl font-light">
              Historique des consultations{" "}
              <span className="mono text-sm opacity-60 ml-2">
                {consultations.length}
              </span>
            </h2>
          </div>
        </div>

        {consultations.length === 0 ? (
          <div
            className="bracket-frame p-10 text-center"
            style={{ background: "#f4f1ea" }}
          >
            <div
              className="w-12 h-12 mx-auto mb-3 rounded-full flex items-center justify-center"
              style={{ background: "#1a233210" }}
            >
              <Calendar size={18} />
            </div>
            <div className="serif text-lg font-light mb-2">
              Aucune consultation
            </div>
            <p className="text-sm opacity-60 mb-4">
              Lancez une première analyse IA pour démarrer le suivi.
            </p>
            <button
              onClick={onNewConsultation}
              className="btn-primary px-5 py-2.5 mono text-[11px] tracking-[0.2em] uppercase inline-flex items-center gap-2"
            >
              <Sparkles size={14} /> Lancer une consultation
            </button>
          </div>
        ) : (
          <div className="space-y-3">
            {consultations.map((c, i) => (
              <ConsultationRow
                key={c.id}
                c={c}
                index={i}
                onView={() =>
                  go("consultation_view", { patientId: patient.id, consId: c.id })
                }
                onDelete={() => onDeleteConsultation(c.id)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
