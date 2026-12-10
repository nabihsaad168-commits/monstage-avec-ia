
import { useCallback, useState } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate
} from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import CustomAlert from "./components/CustomAlert";
import ChatAssistant from "./components/ChatAssistant";

import Home from "./pages/Home";
import Jobs from "./pages/Jobs";
import JobDetails from "./pages/JobDetails";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Applications from "./pages/Applications";


import "./App.css";

function lireSession() {
  try {
    return JSON.parse(localStorage.getItem("sf_session") || "null");
  } catch {
    return null;
  }
}

function Application() {
  const [utilisateur, setUtilisateur] = useState(lireSession);
  const [alerte, setAlerte] = useState(null);

  const notifier = useCallback((type, titre, message) => {
    setAlerte({ type, titre, message });
  }, []);

  const fermerAlerte = useCallback(() => {
    setAlerte(null);
  }, []);

  return (
    <BrowserRouter>
      <div className="app-shell">
        <Navbar
          utilisateur={utilisateur}
          setUtilisateur={setUtilisateur}
        />

        <CustomAlert alerte={alerte} fermer={fermerAlerte} />

        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />

            <Route path="/stages" element={<Jobs />} />

            <Route
              path="/stages/:id"
              element={
                <JobDetails
                  utilisateur={utilisateur}
                  notifier={notifier}
                />
              }
            />

            <Route
              path="/inscription"
              element={
                <Register
                  setUtilisateur={setUtilisateur}
                  notifier={notifier}
                />
              }
            />

            <Route
              path="/connexion"
              element={
                <Login
                  setUtilisateur={setUtilisateur}
                  notifier={notifier}
                />
              }
            />

            <Route
              path="/candidatures"
              element={
                utilisateur
                  ? <Applications utilisateur={utilisateur} />
                  : <Navigate to="/connexion" replace />
              }
            />

           
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>

        <Footer />

        <ChatAssistant utilisateur={utilisateur} />
      </div>
    </BrowserRouter>
  );
}

export default function App() {
  return <Application />;
}
