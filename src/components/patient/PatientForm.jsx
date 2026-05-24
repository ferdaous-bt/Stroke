import { useState } from "react";
import { ArrowLeft, User, Sparkles } from "lucide-react";
import Section from "../common/Section";
import LabeledInput from "../common/LabeledInput";
import LabeledSelect from "../common/LabeledSelect";
import LabeledTextarea from "../common/LabeledTextarea";
import ClinicalFields from "./ClinicalFields";
import { EMPTY_CLINICAL } from "../../utils/constants";
import { uuid } from "../../utils/helpers";
import { validatePatientForm } from "../../utils/validation";

export default function PatientForm({ existing, onSave, onCancel }) {
  const [form, setForm] = useState(
    existing || {
      id: uuid(),
      fileNumber: "PAT-" + Math.floor(Math.random() * 90000 + 10000),
      firstName: "",
      lastName: "",
      birthDate: "",
      phone: "",
      address: "",
      allergies: "",
      history: "",
      clinical: { ...EMPTY_CLINICAL },
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }
  );

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));
  const setC = (k, v) =>
    setForm((f) => ({ ...f, clinical: { ...f.clinical, [k]: v } }));

  const submit = () => {
    const validation = validatePatientForm(form);
    if (!validation.valid) {
      alert(validation.error);
      return;
    }
    onSave({ ...form, updatedAt: new Date().toISOString() });
  };

  return (
    <div>
      <button
        onClick={onCancel}
        className="mb-6 flex items-center gap-2 mono text-[11px] tracking-[0.2em] uppercase opacity-60 hover:opacity-100 transition"
      >
        <ArrowLeft size={14} /> Retour
      </button>

      <div className="mb-10 fade-up d1">
        <div className="mono text-[10px] tracking-[0.2em] uppercase mb-4 opacity-60">
          ——— {existing ? "Édition" : "Nouveau dossier"}
        </div>
        <h1 className="serif text-4xl md:text-5xl font-light tracking-tight">
          {existing ? (
            <>
              Modifier le <span className="italic">dossier</span>
            </>
          ) : (
            <>
              Créer un{" "}
              <span className="italic" style={{ color: "#c84b31" }}>
                nouveau patient
              </span>
            </>
          )}
        </h1>
      </div>

      {/* IDENTITY */}
      <Section title="Identité" index="A" icon={<User size={14} />}>
        <LabeledInput
          label="Nom"
          value={form.lastName}
          onChange={(v) => set("lastName", v)}
        />
        <LabeledInput
          label="Prénom"
          value={form.firstName}
          onChange={(v) => set("firstName", v)}
        />
        <LabeledInput
          label="N° dossier"
          value={form.fileNumber}
          onChange={(v) => set("fileNumber", v)}
        />
        <LabeledInput
          label="Date de naissance"
          type="date"
          value={form.birthDate}
          onChange={(v) => set("birthDate", v)}
        />
        <LabeledInput
          label="Téléphone"
          value={form.phone}
          onChange={(v) => set("phone", v)}
        />
        <LabeledSelect
          label="Sexe"
          value={form.clinical.sex}
          onChange={(v) => setC("sex", v)}
          options={[
            { v: "M", l: "Homme" },
            { v: "F", l: "Femme" },
          ]}
        />
        <div className="col-span-2">
          <LabeledInput
            label="Adresse"
            value={form.address}
            onChange={(v) => set("address", v)}
          />
        </div>
        <div className="col-span-2">
          <LabeledTextarea
            label="Antécédents médicaux"
            value={form.history}
            onChange={(v) => set("history", v)}
          />
        </div>
        <div className="col-span-2">
          <LabeledTextarea
            label="Allergies"
            value={form.allergies}
            onChange={(v) => set("allergies", v)}
          />
        </div>
      </Section>

      {/* DEMOGRAPHICS */}
      <ClinicalFields clinical={form.clinical} setC={setC} />

      {/* SAVE */}
      <div className="flex gap-3 mt-10">
        <button
          onClick={submit}
          className="btn-primary flex-1 py-4 mono text-[11px] tracking-[0.2em] uppercase flex items-center justify-center gap-2"
        >
          <Sparkles size={14} /> Enregistrer le dossier
        </button>
        <button
          onClick={onCancel}
          className="btn-ghost px-8 py-4 mono text-[11px] tracking-[0.2em] uppercase"
        >
          Annuler
        </button>
      </div>
    </div>
  );
}
