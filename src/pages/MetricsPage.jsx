import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  Cell,
  PieChart,
  Pie,
} from "recharts";
import {
  Sparkles,
  TrendingUp,
  Activity,
  FileText,
} from "lucide-react";
import StatCard from "../components/common/StatCard";

export default function MetricsPage() {
  const modelComparison = [
    {
      name: "DecisionTree",
      Accuracy: 99.92,
      "F1 macro": 99.95,
      Balanced: 99.94,
      Kappa: 99.89,
    },
    {
      name: "XGBoost",
      Accuracy: 99.92,
      "F1 macro": 99.95,
      Balanced: 99.93,
      Kappa: 99.89,
    },
    {
      name: "RandomForest",
      Accuracy: 99.59,
      "F1 macro": 99.71,
      Balanced: 99.73,
      Kappa: 99.42,
    },
    {
      name: "SVM-RBF",
      Accuracy: 99.56,
      "F1 macro": 99.71,
      Balanced: 99.78,
      Kappa: 99.38,
    },
    {
      name: "LogReg",
      Accuracy: 96.14,
      "F1 macro": 96.41,
      Balanced: 97.43,
      Kappa: 94.57,
    },
  ];

  const featureImportance = [
    { f: "RDEF5 (Hémianopsie)", imp: 19.75 },
    { f: "RDEF7 (Tronc)", imp: 18.8 },
    { f: "RDEF_SCORE", imp: 18.79 },
    { f: "RDEF4 (Dysphasie)", imp: 12.19 },
    { f: "RDEF6 (Visuospatial)", imp: 8.91 },
    { f: "RCONSC", imp: 4.88 },
    { f: "RDEF2 (Bras)", imp: 4.64 },
    { f: "RDEF3 (Jambe)", imp: 3.64 },
    { f: "RDEF8 (Autre)", imp: 2.68 },
    { f: "RDEF1 (Face)", imp: 1.96 },
  ];

  const stypeDist = [
    { name: "PACS", value: 7855, color: "#d97706" },
    { name: "LACS", value: 4657, color: "#2d5a3d" },
    { name: "TACS", value: 4638, color: "#c84b31" },
    { name: "POCS", value: 2228, color: "#1e3a5f" },
    { name: "OTH", value: 57, color: "#6b7280" },
  ];

  const diedMetrics = [
    { metric: "Accuracy", score: 79.3 },
    { metric: "Balanced Acc", score: 63.2 },
    { metric: "F1 (décédé)", score: 42.4 },
    { metric: "ROC-AUC", score: 74.5 },
    { metric: "Precision", score: 57.0 },
    { metric: "Recall", score: 34.0 },
  ];

  return (
    <div>
      <div className="mb-12 fade-up d1">
        <div className="mono text-[10px] tracking-[0.2em] uppercase mb-5 opacity-60">
          ——— Modèle ML · Dashboard analytique
        </div>
        <h1 className="serif text-5xl md:text-6xl font-light leading-[0.95] tracking-tight">
          Performances du <br />
          <span className="italic" style={{ color: "#c84b31" }}>
            modèle prédictif
          </span>
          .
        </h1>
        <p className="mt-4 text-sm opacity-70 max-w-2xl">
          Résultats issus du notebook d'entraînement sur le dataset IST (19,435
          patients, 25 features cliniques). Évaluation sur ensemble de test
          stratifié 20%.
        </p>
      </div>

      {/* Summary stats */}
      <section className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-10">
        <StatCard
          d="d2"
          label="Meilleur modèle"
          value="XGBoost"
          icon={<Sparkles size={14} />}
          tone="ok"
        />
        <StatCard
          d="d3"
          label="F1 macro (STYPE)"
          value="99.95%"
          icon={<TrendingUp size={14} />}
          tone="ok"
        />
        <StatCard
          d="d4"
          label="AUC (DIED)"
          value="74.5%"
          icon={<Activity size={14} />}
        />
        <StatCard
          d="d5"
          label="Features"
          value="29"
          icon={<FileText size={14} />}
        />
      </section>

      {/* Model comparison */}
      <section className="mb-12 fade-up d2">
        <div className="flex items-baseline gap-4 mb-6">
          <span className="mono text-xs opacity-60">01</span>
          <h2 className="serif text-2xl md:text-3xl font-light">
            Comparaison des 5 modèles (cible : STYPE)
          </h2>
        </div>
        <div
          className="border-2 border-black p-5"
          style={{ background: "#f4f1ea" }}
        >
          <ResponsiveContainer width="100%" height={340}>
            <BarChart
              data={modelComparison}
              margin={{ top: 10, right: 20, left: 0, bottom: 5 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#1a233220" />
              <XAxis
                dataKey="name"
                stroke="#1a2332"
                fontSize={12}
                fontFamily="'JetBrains Mono', monospace"
              />
              <YAxis
                stroke="#1a2332"
                fontSize={11}
                domain={[90, 100]}
                fontFamily="'JetBrains Mono', monospace"
              />
              <Tooltip
                contentStyle={{
                  background: "#1a2332",
                  border: "2px solid #1a2332",
                  color: "#f4f1ea",
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: 11,
                }}
              />
              <Legend
                wrapperStyle={{
                  fontSize: 11,
                  fontFamily: "'JetBrains Mono', monospace",
                  textTransform: "uppercase",
                }}
              />
              <Bar dataKey="Accuracy" fill="#1a2332" />
              <Bar dataKey="F1 macro" fill="#c84b31" />
              <Bar dataKey="Balanced" fill="#2d5a3d" />
              <Bar dataKey="Kappa" fill="#d97706" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </section>

      {/* Feature importance + Distribution */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-12">
        <div className="fade-up d3">
          <div className="flex items-baseline gap-4 mb-6">
            <span className="mono text-xs opacity-60">02</span>
            <h2 className="serif text-xl md:text-2xl font-light">
              Top 10 features importantes
            </h2>
          </div>
          <div
            className="border-2 border-black p-4"
            style={{ background: "#f4f1ea" }}
          >
            <ResponsiveContainer width="100%" height={360}>
              <BarChart
                data={featureImportance}
                layout="vertical"
                margin={{ left: 10 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#1a233220" />
                <XAxis
                  type="number"
                  stroke="#1a2332"
                  fontSize={10}
                  fontFamily="'JetBrains Mono', monospace"
                />
                <YAxis
                  type="category"
                  dataKey="f"
                  stroke="#1a2332"
                  fontSize={10}
                  width={140}
                  fontFamily="'JetBrains Mono', monospace"
                />
                <Tooltip
                  contentStyle={{
                    background: "#1a2332",
                    border: "2px solid #1a2332",
                    color: "#f4f1ea",
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: 11,
                  }}
                />
                <Bar dataKey="imp" fill="#c84b31" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="fade-up d4">
          <div className="flex items-baseline gap-4 mb-6">
            <span className="mono text-xs opacity-60">03</span>
            <h2 className="serif text-xl md:text-2xl font-light">
              Distribution STYPE (dataset)
            </h2>
          </div>
          <div
            className="border-2 border-black p-4"
            style={{ background: "#f4f1ea" }}
          >
            <ResponsiveContainer width="100%" height={360}>
              <PieChart>
                <Pie
                  data={stypeDist}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={110}
                  innerRadius={55}
                  label={({ name, percent }) =>
                    `${name} ${(percent * 100).toFixed(0)}%`
                  }
                  labelLine={false}
                >
                  {stypeDist.map((e, i) => (
                    <Cell
                      key={i}
                      fill={e.color}
                      stroke="#f4f1ea"
                      strokeWidth={2}
                    />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    background: "#1a2332",
                    border: "2px solid #1a2332",
                    color: "#f4f1ea",
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: 11,
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </section>

      {/* DIED performance */}
      <section className="fade-up d5 mb-12">
        <div className="flex items-baseline gap-4 mb-6">
          <span className="mono text-xs opacity-60">04</span>
          <h2 className="serif text-2xl md:text-3xl font-light">
            Prédiction mortalité (DIED) — XGBoost
          </h2>
        </div>
        <div
          className="border-2 border-black p-5"
          style={{ background: "#f4f1ea" }}
        >
          <ResponsiveContainer width="100%" height={300}>
            <RadarChart data={diedMetrics}>
              <PolarGrid stroke="#1a233230" />
              <PolarAngleAxis
                dataKey="metric"
                tick={{
                  fill: "#1a2332",
                  fontSize: 11,
                  fontFamily: "'JetBrains Mono', monospace",
                }}
              />
              <PolarRadiusAxis
                angle={90}
                domain={[0, 100]}
                tick={{ fill: "#1a233260", fontSize: 10 }}
              />
              <Radar
                name="Score (%)"
                dataKey="score"
                stroke="#c84b31"
                fill="#c84b31"
                fillOpacity={0.4}
                strokeWidth={2}
              />
              <Tooltip
                contentStyle={{
                  background: "#1a2332",
                  border: "2px solid #1a2332",
                  color: "#f4f1ea",
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: 11,
                }}
              />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      </section>

      {/* Methodology */}
      <section
        className="fade-up d6 border-2 border-black p-6 md:p-8"
        style={{ background: "#f4f1ea" }}
      >
        <div className="mono text-[10px] tracking-widest uppercase opacity-60 mb-3">
          Méthodologie
        </div>
        <h3 className="serif text-2xl font-light mb-4">
          Pipeline d'entraînement
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm leading-relaxed">
          <div className="space-y-2">
            <MethodRow
              step="01"
              label="Dataset"
              value="IST · 19,435 patients · 25 features sélectionnées"
            />
            <MethodRow
              step="02"
              label="Cleaning"
              value="Winsorisation, doublons, OCCODE invalides"
            />
            <MethodRow
              step="03"
              label="Feature Eng."
              value="RDEF_SCORE, binning âge/TA/délai, logique floue"
            />
            <MethodRow
              step="04"
              label="Encoding"
              value="Binaire + Ordinal + One-Hot"
            />
          </div>
          <div className="space-y-2">
            <MethodRow
              step="05"
              label="Normalization"
              value="StandardScaler sur features continues"
            />
            <MethodRow
              step="06"
              label="Balancing"
              value="SMOTE sur train (OTH: 55 → équilibré)"
            />
            <MethodRow
              step="07"
              label="Split"
              value="Stratifié 80/20 + StratifiedKFold (k=5)"
            />
            <MethodRow
              step="08"
              label="Metrics"
              value="Accuracy, F1 macro/weighted, Kappa, AUC"
            />
          </div>
        </div>
      </section>
    </div>
  );
}

function MethodRow({ step, label, value }) {
  return (
    <div className="flex items-start gap-3">
      <span className="mono text-[10px] opacity-50 mt-0.5">{step}</span>
      <div>
        <span className="font-semibold text-xs uppercase tracking-wider">
          {label}
        </span>
        <span className="opacity-80"> · {value}</span>
      </div>
    </div>
  );
}
