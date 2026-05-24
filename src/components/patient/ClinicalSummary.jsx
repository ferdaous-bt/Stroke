import DataChip from "../common/DataChip";

export default function ClinicalSummary({ c }) {
  const rdefLabels = [
    "Faciale",
    "Bras",
    "Jambe",
    "Dysphasie",
    "Hémianopsie",
    "Visuospatial",
    "Tronc",
    "Autre",
  ];
  const activeDefs = rdefLabels.filter((_, i) => c[`rdef${i + 1}`] === "Y");

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
      <DataChip label="Âge" value={`${c.age} ans`} />
      <DataChip label="Sexe" value={c.sex === "M" ? "H" : "F"} />
      <DataChip label="Délai" value={`${c.rdelay} h`} />
      <DataChip
        label="Conscience"
        value={
          c.rconsc === "F"
            ? "Vigilant"
            : c.rconsc === "D"
            ? "Somnolent"
            : "Incons."
        }
      />
      <DataChip label="TA systolique" value={`${c.rsbp} mmHg`} />
      <DataChip
        label="Fibrillation"
        value={c.ratrial === "Y" ? "Oui" : "Non"}
      />
      <DataChip label="Scanner" value={c.rct === "Y" ? "Fait" : "Non"} />
      <DataChip
        label="Infarctus"
        value={c.rvisinf === "Y" ? "Visible" : "Non"}
      />
      <div
        className="col-span-2 md:col-span-4 border-2 border-black p-4"
        style={{ background: "#f4f1ea" }}
      >
        <div className="mono text-[10px] tracking-widest uppercase opacity-60 mb-2">
          Déficits présents ({activeDefs.length}/8)
        </div>
        {activeDefs.length === 0 ? (
          <span className="text-sm opacity-60">Aucun</span>
        ) : (
          <div className="flex flex-wrap gap-1.5">
            {activeDefs.map((d) => (
              <span
                key={d}
                className="chip"
                style={{
                  borderColor: "#c84b31",
                  color: "#c84b31",
                  background: "#c84b3110",
                }}
              >
                {d}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
