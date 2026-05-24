# NeuroPredict

> **AI-powered Clinical Decision Support System (CDSS) for stroke subtype classification and 6-month mortality risk prediction.**

NeuroPredict is a full-stack web application that helps neurologists and clinicians classify ischemic stroke subtypes (OCSP: TACS, PACS, LACS, POCS, OTH) and estimate 6-month mortality risk based on clinical features at admission. The system combines a machine-learning model trained on the **International Stroke Trial (IST)** dataset (~19,000 patients) with a large-language-model layer (Claude Sonnet 4) that produces structured clinical reasoning.

---

## Demo

A full walkthrough of the application is included in this repository as [`demo.mov`](demo.mov) (screen recording, ~76 MB, 540p).

The demo covers: professional login, patient creation, clinical-data entry wizard, AI prediction with reasoning, consultation history, PDF export, and the model-metrics dashboard.

---

## Screenshots

| Login (medical professionals only) | Patient dashboard |
| :--: | :--: |
| ![Login](docs/screenshots/01_login.png) | ![Dashboard](docs/screenshots/02_dashboard.png) |

| Clinical data wizard | AI prediction result |
| :--: | :--: |
| ![Patient wizard](docs/screenshots/06_patient_wizard.png) | ![Prediction result](docs/screenshots/07_prediction_result.png) |

| Model metrics dashboard |
| :--: |
| ![Metrics](docs/screenshots/09_admin_stats.png) |

---

## Features

- **Professional login** — email validation restricted to medical domains (`@*hopital`, `@*hospital`, `dr.*`, `*.md`, etc.).
- **Patient management** — full CRUD on patient records with persistent local storage.
- **Clinical-data wizard** — guided form for IST-aligned features: age, sex, time-to-admission, consciousness level, systolic BP, atrial fibrillation, CT findings, and 8 neurological deficits.
- **AI-driven prediction** — Claude Sonnet 4 returns a structured JSON response:
  - OCSP subtype (TACS / PACS / LACS / POCS / OTH) with confidence score
  - 6-month mortality risk (low / moderate / high / very high) and percentage
  - Severity score (0–10)
  - Key clinical factors, reasoning (4–6 sentences), recommendations, and red flags
- **Consultation history** — per-patient chronological log of all AI consultations.
- **PDF export** — printable consultation reports.
- **Model metrics dashboard** — comparison of 5 ML models, feature importance, OCSP subtype distribution.
- **Design system** — Fraunces (serif), Inter Tight (sans), JetBrains Mono (data), `lucide-react` icon set.

---

## Tech stack

| Layer | Technology |
| --- | --- |
| Frontend | React 19, Vite 8 |
| Charts | Recharts 3 |
| Icons | lucide-react |
| AI | Anthropic Claude API (Sonnet 4) |
| Persistence | `window.storage` (localStorage wrapper) |
| Linting | ESLint 9 + react-hooks plugin |

---

## Machine-learning models

The frontend metrics page reports the cross-validated performance of five models trained on the IST cohort (notebook in the parent research repository):

| Model | Accuracy | F1 macro | Balanced Acc. | Kappa |
| --- | :--: | :--: | :--: | :--: |
| DecisionTree | 99.92 | 99.95 | 99.94 | 99.89 |
| XGBoost | 99.92 | 99.95 | 99.93 | 99.89 |
| RandomForest | 99.59 | 99.71 | 99.73 | 99.42 |
| SVM-RBF | 99.56 | 99.71 | 99.78 | 99.38 |
| LogReg | 96.14 | 96.41 | 97.43 | 94.57 |

**Top feature importances** (Random Forest): RDEF5 (hemianopia) 19.8 %, RDEF7 (brainstem signs) 18.8 %, RDEF_SCORE 18.8 %, RDEF4 (dysphasia) 12.2 %.

---

## Installation

```bash
git clone https://github.com/ferdaous-bt/Stroke.git
cd Stroke
npm install
npm run dev
```

The dev server runs at `http://localhost:5173`.

### Environment

The AI integration calls the Anthropic API directly from the browser (research prototype). For production use, route the request through a backend proxy and never expose API keys to the client.

### Available scripts

```bash
npm run dev       # start Vite dev server with HMR
npm run build     # production build
npm run preview   # preview production build
npm run lint      # run ESLint
```

---

## Project structure

```
src/
├── components/
│   ├── layout/          GlobalStyles, TopBar, Footer
│   ├── common/          LabeledInput, LabeledSelect, StatCard, InfoBox, ...
│   ├── patient/         PatientForm, PatientDetail, ClinicalFields, ClinicalSummary
│   └── consultation/    ConsultationNew, ConsultationView, ConsultationRow
├── pages/               LoginScreen, Dashboard, MetricsPage
├── utils/               constants.js, helpers.js, ai.js, validation.js
├── App.jsx              root component (state, routing)
└── main.jsx             entry point
```

Detailed structure documentation is available in [`PROJECT_STRUCTURE.md`](PROJECT_STRUCTURE.md).

---

## Clinical context

The OCSP (Oxfordshire Community Stroke Project) classification used by the predictor:

- **TACS** — Total Anterior Circulation Syndrome: cortical dysfunction + hemianopia + face/arm/leg motor deficit.
- **PACS** — Partial Anterior Circulation Syndrome: any 2 of the TACS criteria, isolated cortical dysfunction, or partial motor deficit.
- **LACS** — Lacunar Syndrome: pure motor / sensory deficit without cortical signs or hemianopia.
- **POCS** — Posterior Circulation Syndrome: brainstem or cerebellar signs.
- **OTH** — Other.

---

## Disclaimer

NeuroPredict is an **academic research prototype**. It is not a certified medical device and must not be used as the sole basis for clinical decisions. Predictions are intended to support, not replace, clinician judgment.

---

## Author

**Ferdaous Ben Taleb**
Academic project — Stroke subtype classification and outcome prediction using the IST dataset.

Related research artifacts (notebook, paper, report) are maintained outside this repository in the `~/Desktop/stroke` working directory.
