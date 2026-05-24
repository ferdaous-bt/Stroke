import Section from "../common/Section";
import LabeledInput from "../common/LabeledInput";
import LabeledSelect from "../common/LabeledSelect";
import { YN } from "../../utils/constants";
import { Clock, Heart, FileText, Activity } from "lucide-react";

export default function ClinicalFields({ clinical, setC }) {
  return (
    <>
      <Section title="Présentation initiale" index="B" icon={<Clock size={14} />}>
        <LabeledInput
          label="Âge"
          unit="ans"
          type="number"
          value={clinical.age}
          onChange={(v) => setC("age", +v)}
        />
        <LabeledInput
          label="Délai AVC → admission"
          unit="h"
          type="number"
          value={clinical.rdelay}
          onChange={(v) => setC("rdelay", +v)}
        />
        <LabeledSelect
          label="État de conscience"
          value={clinical.rconsc}
          onChange={(v) => setC("rconsc", v)}
          options={[
            { v: "F", l: "Vigilant" },
            { v: "D", l: "Somnolent" },
            { v: "U", l: "Inconscient" },
          ]}
        />
        <LabeledInput
          label="Tension systolique"
          unit="mmHg"
          type="number"
          value={clinical.rsbp}
          onChange={(v) => setC("rsbp", +v)}
        />
        <LabeledSelect
          label="AVC pendant sommeil"
          value={clinical.rsleep}
          onChange={(v) => setC("rsleep", v)}
          options={YN}
        />
      </Section>

      <Section title="Antécédents & traitements" index="C" icon={<Heart size={14} />}>
        <LabeledSelect
          label="Fibrillation auriculaire"
          value={clinical.ratrial}
          onChange={(v) => setC("ratrial", v)}
          options={YN}
        />
        <LabeledSelect
          label="Aspirine (3 derniers jours)"
          value={clinical.rasp3}
          onChange={(v) => setC("rasp3", v)}
          options={YN}
        />
        <LabeledSelect
          label="Héparine (24h)"
          value={clinical.rhep24}
          onChange={(v) => setC("rhep24", v)}
          options={YN}
        />
        <LabeledSelect
          label="Aspirine assignée"
          value={clinical.rxasp}
          onChange={(v) => setC("rxasp", v)}
          options={YN}
        />
        <LabeledSelect
          label="Dose héparine"
          value={clinical.rxhep}
          onChange={(v) => setC("rxhep", v)}
          options={[
            { v: "N", l: "Aucune" },
            { v: "L", l: "Faible" },
            { v: "M", l: "Moyenne" },
            { v: "H", l: "Haute" },
          ]}
        />
      </Section>

      <Section title="Imagerie" index="D" icon={<FileText size={14} />}>
        <LabeledSelect
          label="Scanner réalisé"
          value={clinical.rct}
          onChange={(v) => setC("rct", v)}
          options={YN}
        />
        <LabeledSelect
          label="Infarctus visible"
          value={clinical.rvisinf}
          onChange={(v) => setC("rvisinf", v)}
          options={YN}
        />
      </Section>

      <Section title="Déficits neurologiques" index="E" icon={<Activity size={14} />}>
        {[
          ["rdef1", "Faiblesse faciale"],
          ["rdef2", "Faiblesse du bras"],
          ["rdef3", "Faiblesse de la jambe"],
          ["rdef4", "Dysphasie"],
          ["rdef5", "Hémianopsie"],
          ["rdef6", "Déficit visuospatial"],
          ["rdef7", "Signes tronc cérébral"],
          ["rdef8", "Autre déficit"],
        ].map(([k, l]) => (
          <LabeledSelect
            key={k}
            label={l}
            value={clinical[k]}
            onChange={(v) => setC(k, v)}
            options={[
              { v: "N", l: "Absent" },
              { v: "Y", l: "Présent" },
              { v: "C", l: "Non évaluable" },
            ]}
          />
        ))}
      </Section>
    </>
  );
}
