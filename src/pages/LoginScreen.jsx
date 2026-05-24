import { useState } from "react";
import { Brain, Lock, ChevronRight } from "lucide-react";
import GlobalStyles from "../components/layout/GlobalStyles";
import LabeledInput from "../components/common/LabeledInput";
import LabeledSelect from "../components/common/LabeledSelect";
import { isProEmail } from "../utils/helpers";
import { validateLoginForm } from "../utils/validation";

export default function LoginScreen({ onLogin, fontsLoaded }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [specialty, setSpecialty] = useState("Neurologie");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = () => {
    setError("");
    const validation = validateLoginForm(name, email, password);
    if (!validation.valid) {
      return setError(validation.error);
    }
    if (!isProEmail(email)) {
      return setError(
        "Email non reconnu comme professionnel médical. Formats acceptés : dr.*@*, *@*hopital/hospital/clinique/chu-*, *.md"
      );
    }
    setLoading(true);
    setTimeout(() => {
      onLogin({
        name,
        email,
        specialty,
        loggedAt: new Date().toISOString(),
      });
    }, 400);
  };

  return (
    <div
      style={{
        fontFamily: "'Inter Tight', sans-serif",
        backgroundColor: "#f4f1ea",
        minHeight: "100vh",
        color: "#1a2332",
      }}
    >
      <GlobalStyles />
      <div
        className={
          fontsLoaded
            ? "loaded min-h-screen grid grid-cols-1 lg:grid-cols-2"
            : "min-h-screen grid grid-cols-1 lg:grid-cols-2"
        }
      >
        {/* LEFT PANEL */}
        <div
          className="relative grain p-10 md:p-16 flex flex-col justify-between border-r-2 border-black"
          style={{ background: "#1a2332", color: "#f4f1ea" }}
        >
          <div className="fade-up d1 flex items-center gap-3">
            <div
              className="w-10 h-10 rounded-full flex items-center justify-center"
              style={{ background: "#f4f1ea" }}
            >
              <Brain size={20} color="#1a2332" strokeWidth={2} />
            </div>
            <div>
              <div className="mono text-[10px] tracking-widest uppercase opacity-60">
                IST · CDSS Platform
              </div>
              <div className="serif text-xl font-medium">
                NEURO<span className="italic">predict</span>
              </div>
            </div>
          </div>

          <div>
            <div className="fade-up d2 mono text-[10px] tracking-[0.2em] uppercase opacity-60 mb-6">
              ——— Clinical Decision Support System
            </div>
            <h1 className="fade-up d3 serif text-5xl md:text-6xl font-light leading-[1.05] tracking-tight">
              Évaluation <br />
              clinique de <br />
              <span className="italic" style={{ color: "#e9b892" }}>
                l'AVC
              </span>
              , assistée <br />
              par intelligence <br />
              artificielle.
            </h1>
            <p className="fade-up d4 mt-6 text-sm opacity-70 max-w-sm leading-relaxed">
              Réservé aux professionnels de santé. Accès sécurisé par email
              institutionnel.
            </p>
          </div>

          <div className="fade-up d5 grid grid-cols-3 gap-4 text-[11px] mono tracking-widest uppercase opacity-50">
            <div>
              19,435
              <br />
              <span className="opacity-60">Patients IST</span>
            </div>
            <div>
              OCSP
              <br />
              <span className="opacity-60">Classification</span>
            </div>
            <div>
              Claude
              <br />
              <span className="opacity-60">AI Engine</span>
            </div>
          </div>
        </div>

        {/* RIGHT PANEL - FORM */}
        <div className="p-10 md:p-16 flex flex-col justify-center grain">
          <div className="max-w-md mx-auto w-full">
            <div
              className="fade-up d1 chip mb-8"
              style={{ borderColor: "#c84b31", color: "#c84b31" }}
            >
              <Lock size={10} /> Accès restreint
            </div>
            <h2 className="fade-up d2 serif text-4xl font-light mb-2">
              Connexion praticien
            </h2>
            <p className="fade-up d3 text-sm opacity-70 mb-10">
              Identifiez-vous avec vos identifiants professionnels pour accéder
              au système.
            </p>

            <div className="space-y-4 fade-up d4">
              <LabeledInput
                label="Nom complet"
                placeholder="Dr. Marie Dupont"
                value={name}
                onChange={setName}
              />
              <LabeledInput
                label="Email professionnel"
                placeholder="dr.dupont@chu-paris.fr"
                value={email}
                onChange={setEmail}
                type="email"
              />
              <LabeledSelect
                label="Spécialité"
                value={specialty}
                onChange={setSpecialty}
                options={[
                  { v: "Neurologie", l: "Neurologie" },
                  { v: "Urgences", l: "Médecine d'urgence" },
                  { v: "Cardiologie", l: "Cardiologie" },
                  { v: "Réanimation", l: "Réanimation" },
                  { v: "Gériatrie", l: "Gériatrie" },
                  { v: "Médecine interne", l: "Médecine interne" },
                ]}
              />
              <LabeledInput
                label="Mot de passe"
                placeholder="••••••••"
                value={password}
                onChange={setPassword}
                type="password"
              />
            </div>

            {error && (
              <div
                className="fade-up mt-4 p-3 text-xs border-l-4"
                style={{
                  borderColor: "#c84b31",
                  background: "#c84b3110",
                  color: "#7f1d1d",
                }}
              >
                {error}
              </div>
            )}

            <button
              onClick={submit}
              disabled={loading}
              className="btn-primary fade-up d5 mt-6 w-full py-4 flex items-center justify-center gap-3"
            >
              {loading ? (
                <div className="w-4 h-4 rounded-full border-2 border-white border-t-transparent animate-spin"></div>
              ) : (
                <>
                  <span className="mono text-[11px] tracking-[0.2em] uppercase">
                    Se connecter
                  </span>
                  <ChevronRight size={14} />
                </>
              )}
            </button>

            <div
              className="fade-up d6 mt-8 p-4 border-l-2"
              style={{ borderColor: "#1a2332", background: "#1a233205" }}
            >
              <div className="mono text-[9px] tracking-widest uppercase opacity-60 mb-1">
                Compte démo
              </div>
              <div className="text-xs mono">demo@hospital.com · demo</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
