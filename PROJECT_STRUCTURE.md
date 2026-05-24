# Structure du Projet NeuroPredict

## 📁 Organisation des Fichiers

```
src/
├── components/
│   ├── layout/              # Composants de mise en page
│   │   ├── GlobalStyles.jsx    # Styles CSS globaux
│   │   ├── TopBar.jsx          # Barre de navigation principale
│   │   └── Footer.jsx          # Pied de page
│   │
│   ├── common/              # Composants réutilisables
│   │   ├── LabeledInput.jsx    # Champ de saisie avec label
│   │   ├── LabeledSelect.jsx   # Menu déroulant avec label
│   │   ├── LabeledTextarea.jsx # Zone de texte avec label
│   │   ├── DataChip.jsx        # Puce de données
│   │   ├── InfoBox.jsx         # Boîte d'information
│   │   ├── Section.jsx         # Section de formulaire
│   │   └── StatCard.jsx        # Carte de statistique
│   │
│   ├── patient/             # Composants liés aux patients
│   │   ├── PatientForm.jsx     # Formulaire patient (création/édition)
│   │   ├── PatientDetail.jsx   # Détails d'un patient
│   │   ├── ClinicalFields.jsx  # Champs cliniques réutilisables
│   │   └── ClinicalSummary.jsx # Résumé des données cliniques
│   │
│   └── consultation/        # Composants liés aux consultations
│       ├── ConsultationNew.jsx  # Nouvelle consultation avec IA
│       ├── ConsultationView.jsx # Affichage d'une consultation
│       └── ConsultationRow.jsx  # Ligne de consultation (liste)
│
├── pages/                   # Pages principales
│   ├── LoginScreen.jsx         # Page de connexion
│   ├── Dashboard.jsx           # Tableau de bord principal
│   └── MetricsPage.jsx         # Métriques du modèle ML
│
├── utils/                   # Fonctions utilitaires
│   ├── constants.js            # Constantes globales
│   ├── helpers.js              # Fonctions d'aide (date, couleurs, etc.)
│   ├── ai.js                   # Appel à l'API Claude AI
│   └── validation.js           # Fonctions de validation
│
├── App.jsx                  # Composant racine (routing, état global)
├── main.jsx                 # Point d'entrée React
└── index.css                # Styles CSS de base
```

## 🔄 Flux de Données

### Architecture des Composants

```
App (État global)
├── LoginScreen (si non connecté)
└── [Si connecté]
    ├── TopBar
    ├── Main Content
    │   ├── Dashboard
    │   │   └── Liste patients
    │   ├── PatientForm (nouveau/édition)
    │   ├── PatientDetail
    │   │   ├── ClinicalSummary
    │   │   └── Liste ConsultationRow
    │   ├── ConsultationNew
    │   │   └── ClinicalFields
    │   ├── ConsultationView
    │   │   └── ClinicalSummary
    │   └── MetricsPage
    └── Footer
```

## 🎯 Responsabilités des Modules

### `/components/layout`
- **GlobalStyles**: Définit tous les styles CSS globaux (animations, classes utilitaires)
- **TopBar**: Navigation, menu utilisateur, déconnexion
- **Footer**: Informations de copyright et disclaimers

### `/components/common`
Composants de formulaire et d'affichage réutilisables dans toute l'application.

### `/components/patient`
- **PatientForm**: Gestion complète du formulaire patient (identité + données cliniques)
- **PatientDetail**: Vue détaillée d'un patient avec historique consultations
- **ClinicalFields**: Formulaire des données cliniques (réutilisé dans PatientForm et ConsultationNew)
- **ClinicalSummary**: Affichage formaté des données cliniques

### `/components/consultation`
- **ConsultationNew**: Formulaire de consultation + appel IA
- **ConsultationView**: Rapport de consultation avec export PDF
- **ConsultationRow**: Ligne d'affichage dans la liste

### `/pages`
Pages principales de l'application avec logique métier.

### `/utils`
- **constants.js**: Toutes les constantes (clés de stockage, patterns email, données par défaut)
- **helpers.js**: Fonctions utilitaires (UUID, formatage dates, validation email, couleurs)
- **ai.js**: Communication avec l'API Claude pour les prédictions
- **validation.js**: Validation des formulaires

## 📊 Gestion de l'État

L'état global est géré dans `App.jsx` :
- **user**: Utilisateur connecté
- **patients**: Liste de tous les patients
- **consultations**: Map {patientId: [consultations]}
- **route**: Route actuelle (navigation client-side)

Les données sont persistées dans `localStorage` via `window.storage`.

## 🔀 Navigation (Routing)

Navigation client-side basée sur l'état `route` :
- `dashboard` → Dashboard
- `patient_new` → PatientForm (nouveau)
- `patient_edit` → PatientForm (édition)
- `patient_detail` → PatientDetail
- `consultation_new` → ConsultationNew
- `consultation_view` → ConsultationView
- `metrics` → MetricsPage

## 🎨 Design System

### Couleurs
- **Primary**: `#1a2332` (noir bleuté)
- **Accent**: `#c84b31` (rouge orangé)
- **Background**: `#f4f1ea` (beige clair)
- **Success**: `#2d5a3d` (vert)
- **Warning**: `#d97706` (orange)
- **Error**: `#7f1d1d` (rouge foncé)

### Typographie
- **Serif**: Fraunces (titres)
- **Sans-serif**: Inter Tight (corps de texte)
- **Monospace**: JetBrains Mono (données techniques)

## 🚀 Commandes

```bash
# Développement
npm run dev

# Build production
npm run build

# Preview production
npm run preview
```

## 📝 Conventions de Code

- **Composants**: PascalCase (ex: `PatientForm.jsx`)
- **Utilitaires**: camelCase (ex: `helpers.js`)
- **Constantes**: UPPER_SNAKE_CASE (ex: `STORE_KEY`)
- **Props**: camelCase
- **Fonctions**: camelCase
