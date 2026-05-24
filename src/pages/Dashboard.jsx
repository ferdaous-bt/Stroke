import { useState } from "react";
import {
  Plus,
  Search,
  ChevronRight,
  Users,
  FileText,
  AlertTriangle,
  Sparkles,
} from "lucide-react";
import StatCard from "../components/common/StatCard";
import { fmtDate, riskColor } from "../utils/helpers";

export default function Dashboard({ patients, consultations, go, user }) {
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("updated");

  const filtered = patients.filter((p) => {
    const q = search.toLowerCase();
    return (
      !q ||
      p.firstName.toLowerCase().includes(q) ||
      p.lastName.toLowerCase().includes(q) ||
      p.fileNumber.toLowerCase().includes(q)
    );
  });

  const sorted = [...filtered].sort((a, b) => {
    if (sortBy === "name") return a.lastName.localeCompare(b.lastName);
    if (sortBy === "age") return b.clinical.age - a.clinical.age;
    return new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime();
  });

  const totalConsultations = Object.values(consultations).flat().length;
  const highRisk = Object.values(consultations)
    .flat()
    .filter(
      (c) =>
        c.result?.mortality_risk === "élevé" ||
        c.result?.mortality_risk === "très élevé"
    ).length;

  return (
    <div>
      {/* HERO */}
      <section className="mb-12 fade-up d1">
        <div className="mono text-[10px] tracking-[0.2em] uppercase mb-5 opacity-60">
          ——— Tableau de bord · {fmtDate(new Date().toISOString())}
        </div>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h1 className="serif text-5xl md:text-6xl font-light leading-[0.95] tracking-tight">
            Bonjour,{" "}
            <span className="italic" style={{ color: "#c84b31" }}>
              {user.name.split(" ")[0]}
            </span>
            .
          </h1>
          <button
            onClick={() => go("patient_new")}
            className="btn-primary px-5 py-3 flex items-center gap-2 hover-lift"
          >
            <Plus size={16} />
            <span className="mono text-[11px] tracking-[0.2em] uppercase">
              Nouveau patient
            </span>
          </button>
        </div>
      </section>

      {/* STATS */}
      <section className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-12">
        <StatCard
          d="d2"
          label="Patients suivis"
          value={patients.length}
          icon={<Users size={14} />}
        />
        <StatCard
          d="d3"
          label="Consultations"
          value={totalConsultations}
          icon={<FileText size={14} />}
        />
        <StatCard
          d="d4"
          label="Risque élevé"
          value={highRisk}
          icon={<AlertTriangle size={14} />}
          tone="warn"
        />
        <StatCard
          d="d5"
          label="IA active"
          value="● online"
          icon={<Sparkles size={14} />}
          tone="ok"
        />
      </section>

      {/* PATIENT LIST */}
      <section className="fade-up d6">
        <div className="flex items-baseline gap-4 mb-6">
          <span className="mono text-xs opacity-60">01</span>
          <h2 className="serif text-2xl md:text-3xl font-light">
            Fichier patients
          </h2>
        </div>

        {/* Search + sort */}
        <div className="flex flex-wrap gap-3 mb-5">
          <div
            className="flex-1 min-w-[240px] flex items-center gap-2 border-2 border-black px-3"
            style={{ background: "#f4f1ea" }}
          >
            <Search size={14} />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Rechercher nom, prénom ou n° dossier..."
              className="flex-1 py-2.5 bg-transparent outline-none text-sm"
            />
          </div>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="border-2 border-black px-3 py-2.5 text-sm cursor-pointer"
            style={{ background: "#f4f1ea", borderRadius: 0 }}
          >
            <option value="updated">Trier : plus récent</option>
            <option value="name">Trier : nom A-Z</option>
            <option value="age">Trier : âge ↓</option>
          </select>
        </div>

        {patients.length === 0 ? (
          <EmptyPatients onAdd={() => go("patient_new")} />
        ) : (
          <div
            className="border-2 border-black"
            style={{ background: "#f4f1ea" }}
          >
            <div className="hidden md:grid grid-cols-12 gap-3 px-4 py-3 border-b-2 border-black mono text-[10px] tracking-widest uppercase opacity-60 font-semibold">
              <div className="col-span-3">Patient</div>
              <div className="col-span-2">N° dossier</div>
              <div className="col-span-1">Âge</div>
              <div className="col-span-2">Dernière MAJ</div>
              <div className="col-span-2">Consultations</div>
              <div className="col-span-2 text-right">Action</div>
            </div>
            {sorted.map((p, i) => {
              const cons = consultations[p.id] || [];
              const lastCons = cons[0];
              const lastRisk = lastCons?.result?.mortality_risk;
              return (
                <button
                  key={p.id}
                  onClick={() => go("patient_detail", { id: p.id })}
                  className={`w-full grid grid-cols-12 gap-3 px-4 py-4 text-left hover:bg-black hover:text-[#f4f1ea] transition group ${
                    i !== sorted.length - 1 ? "border-b border-black/20" : ""
                  }`}
                >
                  <div className="col-span-12 md:col-span-3 flex items-center gap-3">
                    <div
                      className="w-9 h-9 rounded-full flex items-center justify-center border-2 border-black group-hover:border-white/60"
                      style={{ background: "transparent" }}
                    >
                      <span className="mono text-[10px] font-bold">
                        {(p.firstName[0] + p.lastName[0]).toUpperCase()}
                      </span>
                    </div>
                    <div>
                      <div className="text-sm font-semibold">
                        {p.lastName.toUpperCase()} {p.firstName}
                      </div>
                      <div className="mono text-[10px] opacity-60 uppercase tracking-wider">
                        {p.clinical.sex === "M" ? "Homme" : "Femme"}
                      </div>
                    </div>
                  </div>
                  <div className="col-span-6 md:col-span-2 mono text-xs flex items-center">
                    {p.fileNumber}
                  </div>
                  <div className="col-span-3 md:col-span-1 mono text-xs flex items-center">
                    {p.clinical.age} ans
                  </div>
                  <div className="col-span-6 md:col-span-2 text-xs flex items-center">
                    {fmtDate(p.updatedAt)}
                  </div>
                  <div className="col-span-4 md:col-span-2 text-xs flex items-center gap-2">
                    <span className="mono font-semibold">{cons.length}</span>
                    {lastRisk && (
                      <span
                        className="chip"
                        style={{
                          borderColor: riskColor(lastRisk),
                          color: riskColor(lastRisk),
                        }}
                      >
                        {lastRisk}
                      </span>
                    )}
                  </div>
                  <div className="col-span-2 flex items-center justify-end">
                    <ChevronRight size={16} />
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}

function EmptyPatients({ onAdd }) {
  return (
    <div
      className="bracket-frame p-12 text-center"
      style={{ background: "#f4f1ea" }}
    >
      <div
        className="w-14 h-14 mx-auto mb-4 rounded-full flex items-center justify-center"
        style={{ background: "#1a233210" }}
      >
        <Users size={22} strokeWidth={1.5} />
      </div>
      <div className="serif text-xl font-light mb-2">
        Aucun patient enregistré
      </div>
      <p className="text-sm opacity-60 mb-5 max-w-xs mx-auto">
        Créez votre premier dossier patient pour commencer une consultation.
      </p>
      <button
        onClick={onAdd}
        className="btn-primary px-5 py-2.5 mono text-[11px] tracking-[0.2em] uppercase inline-flex items-center gap-2"
      >
        <Plus size={14} /> Nouveau patient
      </button>
    </div>
  );
}
