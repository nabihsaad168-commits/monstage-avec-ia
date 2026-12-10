
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Register({ setUtilisateur, notifier }) {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    nom: "",
    email: "",
    password: "",
    confirmation: ""
  });

  function changer(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function validerMotDePasse(mdp) {
    let majuscule = false;
    let minuscule = false;
    let chiffre = false;

    for (const caractere of mdp) {
      if (caractere >= "A" && caractere <= "Z") majuscule = true;
      if (caractere >= "a" && caractere <= "z") minuscule = true;
      if (caractere >= "0" && caractere <= "9") chiffre = true;
    }

    return mdp.length >= 8 && majuscule && minuscule && chiffre;
  }

  function inscrire(e) {
    e.preventDefault();

    if (!form.nom.trim() || !form.email.trim()) {
      notifier("error", "Champs obligatoires", "Remplissez tous les champs.");
      return;
    }

    if (!form.email.includes("@") || !form.email.includes(".")) {
      notifier("error", "Email invalide", "Entrez une adresse email valide.");
      return;
    }

    if (!validerMotDePasse(form.password)) {
      notifier("error", "Mot de passe faible", "Utilisez au moins 8 caractères, une majuscule, une minuscule et un chiffre.");
      return;
    }

    if (form.password !== form.confirmation) {
      notifier("error", "Confirmation incorrecte", "Les deux mots de passe sont différents.");
      return;
    }

    const utilisateurs = JSON.parse(
      localStorage.getItem("sf_utilisateurs") || "[]"
    );

    if (utilisateurs.some(
      (u) => u.email.toLowerCase() === form.email.trim().toLowerCase()
    )) {
      notifier("error", "Compte existant", "Cette adresse email est déjà inscrite.");
      return;
    }

    const nouveau = {
      nom: form.nom.trim(),
      email: form.email.trim().toLowerCase(),
      password: form.password
    };

    utilisateurs.push(nouveau);
    localStorage.setItem("sf_utilisateurs", JSON.stringify(utilisateurs));

    const session = { nom: nouveau.nom, email: nouveau.email };
    localStorage.setItem("sf_session", JSON.stringify(session));
    setUtilisateur(session);

    notifier("success", "Bienvenue sur StageFinder !", "Votre compte de démonstration a été créé.");
    navigate("/stages");
  }

  return (
    <section className="auth-page">
      <form className="auth-card" onSubmit={inscrire}>
        <span className="eyebrow">REJOIGNEZ STAGEFINDER</span>
        <h1>Créer un compte</h1>
        <p className="muted">Commencez votre recherche de stage.</p>

        <label>Nom complet</label>
        <input name="nom" value={form.nom} onChange={changer} placeholder="Votre nom" required />

        <label>Adresse email</label>
        <input name="email" type="email" value={form.email} onChange={changer} placeholder="nom@exemple.com" required />

        <label>Mot de passe</label>
        <input name="password" type="password" value={form.password} onChange={changer} placeholder="8 caractères minimum" required />

        <label>Confirmer le mot de passe</label>
        <input name="confirmation" type="password" value={form.confirmation} onChange={changer} placeholder="Retapez votre mot de passe" required />

        <p className="password-help">
          8 caractères minimum, une majuscule, une minuscule et un chiffre.
        </p>

        <button className="btn btn-primary btn-full" type="submit">
          Créer mon compte
        </button>

        <p className="auth-bottom">
          Déjà inscrit ? <Link to="/connexion">Se connecter</Link>
        </p>
      </form>
    </section>
  );
}
