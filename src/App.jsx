import { useState, useEffect } from "react";
import GlobalStyles from "./components/layout/GlobalStyles";
import TopBar from "./components/layout/TopBar";
import Footer from "./components/layout/Footer";
import LoginScreen from "./pages/LoginScreen";
import Dashboard from "./pages/Dashboard";
import MetricsPage from "./pages/MetricsPage";
import PatientForm from "./components/patient/PatientForm";
import PatientDetail from "./components/patient/PatientDetail";
import ConsultationNew from "./components/consultation/ConsultationNew";
import ConsultationView from "./components/consultation/ConsultationView";
import { STORE_KEY } from "./utils/constants";

export default function App() {
  const [fontsLoaded, setFontsLoaded] = useState(false);
  const [user, setUser] = useState(null);
  const [route, setRoute] = useState({ name: "dashboard" });
  const [patients, setPatients] = useState([]);
  const [consultations, setConsultations] = useState({});
  const [dataLoading, setDataLoading] = useState(true);

  // Load fonts once
  useEffect(() => {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href =
      "https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,300;9..144,400;9..144,500;9..144,600;9..144,700;9..144,900&family=Inter+Tight:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600;700&display=swap";
    document.head.appendChild(link);
    setTimeout(() => setFontsLoaded(true), 50);
  }, []);

  // Load persistent data
  useEffect(() => {
    (async () => {
      try {
        const r = await window.storage.get(STORE_KEY);
        if (r && r.value) {
          const d = JSON.parse(r.value);
          setPatients(d.patients || []);
          setConsultations(d.consultations || {});
        }
      } catch (e) {
        /* empty */
      }
      setDataLoading(false);
    })();
  }, []);

  // Save data
  const saveData = async (nextPatients, nextConsultations) => {
    setPatients(nextPatients);
    setConsultations(nextConsultations);
    try {
      await window.storage.set(
        STORE_KEY,
        JSON.stringify({
          patients: nextPatients,
          consultations: nextConsultations,
        })
      );
    } catch (e) {
      /* empty */
    }
  };

  // Patient CRUD
  const upsertPatient = async (p) => {
    const exists = patients.find((x) => x.id === p.id);
    const next = exists
      ? patients.map((x) => (x.id === p.id ? p : x))
      : [p, ...patients];
    await saveData(next, consultations);
  };

  const deletePatient = async (id) => {
    const nextP = patients.filter((x) => x.id !== id);
    const nextC = { ...consultations };
    delete nextC[id];
    await saveData(nextP, nextC);
  };

  const addConsultation = async (patientId, cons) => {
    const list = consultations[patientId] || [];
    const nextC = { ...consultations, [patientId]: [cons, ...list] };
    await saveData(patients, nextC);
  };

  const deleteConsultation = async (patientId, consId) => {
    const list = (consultations[patientId] || []).filter(
      (c) => c.id !== consId
    );
    const nextC = { ...consultations, [patientId]: list };
    await saveData(patients, nextC);
  };

  if (!user)
    return <LoginScreen onLogin={setUser} fontsLoaded={fontsLoaded} />;

  const go = (name, params = {}) => setRoute({ name, ...params });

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
      <div className={fontsLoaded ? "loaded" : ""}>
        <TopBar user={user} onLogout={() => setUser(null)} route={route} go={go} />

        <main className="max-w-7xl mx-auto px-6 md:px-10 py-8 pb-24">
          {dataLoading ? (
            <div className="flex items-center justify-center py-24">
              <div className="w-6 h-6 rounded-full border-2 border-black border-t-transparent animate-spin"></div>
            </div>
          ) : (
            <>
              {route.name === "dashboard" && (
                <Dashboard
                  patients={patients}
                  consultations={consultations}
                  go={go}
                  user={user}
                />
              )}
              {route.name === "patient_new" && (
                <PatientForm
                  onSave={async (p) => {
                    await upsertPatient(p);
                    go("patient_detail", { id: p.id });
                  }}
                  onCancel={() => go("dashboard")}
                />
              )}
              {route.name === "patient_edit" && (
                <PatientForm
                  existing={patients.find((p) => p.id === route.id)}
                  onSave={async (p) => {
                    await upsertPatient(p);
                    go("patient_detail", { id: p.id });
                  }}
                  onCancel={() => go("patient_detail", { id: route.id })}
                />
              )}
              {route.name === "patient_detail" && (
                <PatientDetail
                  patient={patients.find((p) => p.id === route.id)}
                  consultations={consultations[route.id] || []}
                  onEdit={() => go("patient_edit", { id: route.id })}
                  onDelete={async () => {
                    await deletePatient(route.id);
                    go("dashboard");
                  }}
                  onNewConsultation={() =>
                    go("consultation_new", { id: route.id })
                  }
                  onDeleteConsultation={(cid) =>
                    deleteConsultation(route.id, cid)
                  }
                  go={go}
                />
              )}
              {route.name === "consultation_new" && (
                <ConsultationNew
                  patient={patients.find((p) => p.id === route.id)}
                  onSave={async (c) => {
                    await addConsultation(route.id, c);
                    go("patient_detail", { id: route.id });
                  }}
                  onCancel={() => go("patient_detail", { id: route.id })}
                  doctor={user}
                />
              )}
              {route.name === "consultation_view" && (
                <ConsultationView
                  patient={patients.find((p) => p.id === route.patientId)}
                  consultation={(
                    consultations[route.patientId] || []
                  ).find((c) => c.id === route.consId)}
                  doctor={user}
                  onBack={() => go("patient_detail", { id: route.patientId })}
                />
              )}
              {route.name === "metrics" && <MetricsPage />}
            </>
          )}
        </main>

        <Footer />
      </div>
    </div>
  );
}
