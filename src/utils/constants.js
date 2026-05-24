// ============ STORAGE KEYS ============
export const STORE_KEY = "neuropredict:data";
export const SESSION_KEY = "neuropredict:session";

// ============ PROFESSIONAL EMAIL VALIDATION ============
export const PRO_PATTERNS = [
  /^dr\.?[a-z]+@/i,
  /@(hopital|hospital|hôpital|clinic|clinique|medical|medecin|médecin|chu-|aphp|aphm|santé|sante|health)/i,
  /\.(md|health|hospital|hopital|doctor|medical)$/i,
  /@[a-z]+\-(hopital|hospital|clinique|clinic|medical|santé|sante)/i,
];

// ============ DEFAULT CLINICAL DATA ============
export const EMPTY_CLINICAL = {
  age: 70,
  sex: "M",
  rdelay: 12,
  rconsc: "F",
  rsbp: 150,
  ratrial: "N",
  rct: "Y",
  rvisinf: "N",
  rsleep: "N",
  rasp3: "N",
  rhep24: "N",
  rdef1: "N",
  rdef2: "N",
  rdef3: "N",
  rdef4: "N",
  rdef5: "N",
  rdef6: "N",
  rdef7: "N",
  rdef8: "N",
  rxasp: "Y",
  rxhep: "N",
};

// ============ FORM OPTIONS ============
export const YN = [
  { v: "N", l: "Non" },
  { v: "Y", l: "Oui" },
];

export const DEFICIT_LABELS = [
  "Faiblesse faciale",
  "Faiblesse du bras",
  "Faiblesse de la jambe",
  "Dysphasie",
  "Hémianopsie",
  "Déficit visuospatial",
  "Signes tronc cérébral",
  "Autre déficit",
];
