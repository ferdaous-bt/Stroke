// =========================================================
// AI CALL - Claude API for Clinical Decision Support
// =========================================================
export async function callClaudeAI(c) {
  const deficits = [
    { name: "Faiblesse faciale", v: c.rdef1 },
    { name: "Faiblesse du bras", v: c.rdef2 },
    { name: "Faiblesse de la jambe", v: c.rdef3 },
    { name: "Dysphasie", v: c.rdef4 },
    { name: "Hémianopsie", v: c.rdef5 },
    { name: "Déficit visuospatial", v: c.rdef6 },
    { name: "Signes du tronc cérébral", v: c.rdef7 },
    { name: "Autre déficit", v: c.rdef8 },
  ];

  const prompt = `Tu es un système d'aide à la décision clinique (CDSS) spécialisé en neurologie vasculaire, entraîné sur le International Stroke Trial (IST). Analyse ce patient et prédis :
1. Le sous-type clinique d'AVC selon la classification OCSP (TACS, PACS, LACS, POCS, ou OTH)
2. Le risque de mortalité à 6 mois
3. Un score de sévérité global (0-10)

DONNÉES PATIENT :
- Âge : ${c.age} ans · Sexe : ${c.sex === "M" ? "H" : "F"}
- Délai AVC → admission : ${c.rdelay}h
- État de conscience : ${
    c.rconsc === "F" ? "Vigilant" : c.rconsc === "D" ? "Somnolent" : "Inconscient"
  }
- Tension systolique : ${c.rsbp} mmHg
- Fibrillation auriculaire : ${c.ratrial === "Y" ? "Oui" : "Non"}
- Scanner réalisé : ${c.rct === "Y" ? "Oui" : "Non"} · Infarctus visible : ${
    c.rvisinf === "Y" ? "Oui" : "Non"
  }
- AVC pendant sommeil : ${c.rsleep === "Y" ? "Oui" : "Non"}
- Aspirine récente : ${c.rasp3 === "Y" ? "Oui" : "Non"} · Héparine récente : ${
    c.rhep24 === "Y" ? "Oui" : "Non"
  }
- Traitement aspirine assigné : ${c.rxasp === "Y" ? "Oui" : "Non"} · Dose héparine : ${
    c.rxhep
  }

DÉFICITS :
${deficits
  .map(
    (d) =>
      `- ${d.name} : ${
        d.v === "Y" ? "PRÉSENT" : d.v === "N" ? "Absent" : "Non évaluable"
      }`
  )
  .join("\n")}

RÈGLES OCSP :
- TACS : (1) dysfonction corticale (dysphasie OU visuospatial) + (2) hémianopsie + (3) déficit moteur face+bras+jambe
- PACS : 2 des 3 TACS OU dysfonction corticale isolée OU déficit partiel
- LACS : Déficit moteur/sensitif pur SANS dysfonction corticale ni hémianopsie
- POCS : Signes tronc cérébral ou cérébelleux
- OTH : Autre

RÉPONDS UNIQUEMENT EN JSON VALIDE, sans backticks :
{
  "stype": "TACS|PACS|LACS|POCS|OTH",
  "stype_confidence": <0-100>,
  "stype_reasoning": "<2-3 phrases>",
  "mortality_risk": "faible|modéré|élevé|très élevé",
  "mortality_percent": <0-100>,
  "severity_score": <0-10>,
  "key_factors": ["<f1>", "<f2>", "<f3>"],
  "clinical_reasoning": "<4-6 phrases en français>",
  "recommendations": ["<r1>", "<r2>", "<r3>"],
  "red_flags": ["<flag1>", "<flag2>"]
}`;

  const resp = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      model: "claude-sonnet-4-20250514",
      max_tokens: 1500,
      messages: [{ role: "user", content: prompt }],
    }),
  });
  const data = await resp.json();
  let text = data.content.map((i) => i.text || "").join("").trim();
  text = text.replace(/```json|```/g, "").trim();
  return JSON.parse(text);
}
