
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Login({ setUtilisateur, notifier }) {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  function connecter(e) {
    e.preventDefault();

    const utilisateurs = JSON.parse(
      localStorage.getItem("sf_utilisateurs") || "[]"
    );

    const compte = utilisateurs.find(
      (u) =>
        u.email === email.trim().toLowerCase() &&
        u.password === password
    );

    if (!compte) {
      notifier("error", "Connexion impossible", "Email ou mot de passe incorrect.");
      return;
    }

    const session = { nom: compte.nom, email: compte.email };
    localStorage.setItem("sf_session", JSON.stringify(session));
    setUtilisateur(session);

    notifier("success", "Connexion réussie", `Bienvenue, ${compte.nom} !`);
    navigate("/stages");
  }

  return (
    <section className="auth-page">
      <form className="auth-card" onSubmit={connecter}>
        <span className="eyebrow">HEUREUX DE VOUS REVOIR</span>
        <h1>Connexion</h1>
        <p className="muted">Accédez à votre espace étudiant.</p>

        <label>Adresse email</label>
        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required placeholder="nom@exemple.com" />

        <label>Mot de passe</label>
        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required placeholder="Votre mot de passe" />

        <button type="submit" className="btn btn-primary btn-full">
          Se connecter
        </button>

        <p className="auth-bottom">
          Pas encore de compte ? <Link to="/inscription">Créer un compte</Link>
        </p>
      </form>
    </section>
  );
}
