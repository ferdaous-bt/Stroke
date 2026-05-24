import { PRO_PATTERNS } from "./constants";

// ============ ID GENERATION ============
export const uuid = () =>
  Math.random().toString(36).slice(2, 10) + Date.now().toString(36);

// ============ DATE FORMATTING ============
export const fmtDate = (iso) =>
  new Date(iso).toLocaleDateString("fr-FR", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

export const fmtDateTime = (iso) =>
  new Date(iso).toLocaleString("fr-FR", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

// ============ EMAIL VALIDATION ============
export const isProEmail = (e) => {
  if (!e || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e)) return false;
  if (e === "demo@hospital.com" || e === "dr.demo@chu-paris.fr") return true;
  return PRO_PATTERNS.some((r) => r.test(e));
};

// ============ COLOR HELPERS ============
export function riskColor(risk) {
  const map = {
    faible: "#2d5a3d",
    modéré: "#d97706",
    élevé: "#c84b31",
    "très élevé": "#7f1d1d",
  };
  return map[(risk || "").toLowerCase()] || "#1a2332";
}

export function stypeColor(s) {
  return (
    {
      TACS: "#c84b31",
      PACS: "#d97706",
      LACS: "#2d5a3d",
      POCS: "#1e3a5f",
      OTH: "#6b7280",
    }[s] || "#1a2332"
  );
}
