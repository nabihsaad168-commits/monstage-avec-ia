
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { obtenirOffres } from "../services/api";

export default function Jobs() {
  const [recherche, setRecherche] = useState("");
  const [ville, setVille] = useState("Toutes");
  const [filiere, setFiliere] = useState("Toutes");
  const [type, setType] = useState("Tous");

  const offres = obtenirOffres();

  const villes = [
    "Toutes",
    ...new Set(offres.map((o) => o.ville))
  ];

  const filieres = [
    "Toutes",
    ...new Set(offres.map((o) => o.filiere))
  ];

  const types = [
    "Tous",
    ...new Set(offres.map((o) => o.type))
  ];

  const resultats = useMemo(() => {
    return offres.filter((o) => {
      const texte = [
        o.titre,
        o.entreprise,
        o.description,
        o.filiere,
        ...o.competences
      ].join(" ").toLowerCase();

      return (
        texte.includes(recherche.toLowerCase()) &&
        (ville === "Toutes" || o.ville === ville) &&
        (filiere === "Toutes" || o.filiere === filiere) &&
        (type === "Tous" || o.type === type)
      );
    });
  }, [offres, recherche, ville, filiere, type]);

  function reinitialiser() {
    setRecherche("");
    setVille("Toutes");
    setFiliere("Toutes");
    setType("Tous");
  }

  return (
    <section className="section page-section">
      <span className="eyebrow">
        TROUVEZ VOTRE OPPORTUNITÉ
      </span>

      <h1>Offres de stage</h1>

      <p className="muted">
        Découvrez des opportunités dans plusieurs filières
        et trouvez un stage adapté à votre formation.
      </p>

      <div className="search-panel">
        <input
          type="text"
          value={recherche}
          onChange={(e) => setRecherche(e.target.value)}
          placeholder="Métier, entreprise, compétence..."
        />

        <select
          value={filiere}
          onChange={(e) => setFiliere(e.target.value)}
        >
          {filieres.map((f) => (
            <option key={f} value={f}>
              {f === "Toutes" ? "Toutes les filières" : f}
            </option>
          ))}
        </select>

        <select
          value={ville}
          onChange={(e) => setVille(e.target.value)}
        >
          {villes.map((v) => (
            <option key={v} value={v}>
              {v === "Toutes" ? "Toutes les villes" : v}
            </option>
          ))}
        </select>

        <select
          value={type}
          onChange={(e) => setType(e.target.value)}
        >
          {types.map((t) => (
            <option key={t} value={t}>
              {t === "Tous" ? "Tous les modes" : t}
            </option>
          ))}
        </select>

        <button
          type="button"
          className="btn btn-primary"
          onClick={reinitialiser}
        >
          Réinitialiser
        </button>
      </div>

      <p className="results-count">
        {resultats.length} offre(s) trouvée(s)
      </p>

      <div className="jobs-grid">
        {resultats.map((offre) => (
          <article className="job-card" key={offre.id}>
            <div className="job-card-heading">
              <div className="company-avatar">
                {offre.entreprise.charAt(0)}
              </div>

              <span className="job-location">
                {offre.ville}
              </span>
            </div>

            <p className="eyebrow">{offre.filiere}</p>

            <h3>{offre.titre}</h3>

            <p className="muted">
              {offre.entreprise}
            </p>

            <p>{offre.description}</p>

            <div className="skill-list">
              {offre.competences.map((c) => (
                <span key={c}>{c}</span>
              ))}
            </div>

            <p className="muted">
              Durée : {offre.duree}
            </p>

            <p className="muted">
              Mode : {offre.type}
            </p>

            <Link
              to={`/stages/${offre.id}`}
              className="btn btn-primary btn-full"
            >
              Voir les détails
            </Link>
          </article>
        ))}
      </div>

      {resultats.length === 0 && (
        <div className="empty-state">
          <h3>Aucune offre trouvée</h3>
          <p>
            Essayez un autre mot-clé ou modifiez les filtres.
          </p>

          <button
            type="button"
            className="btn btn-primary"
            onClick={reinitialiser}
          >
            Voir toutes les offres
          </button>
        </div>
      )}
    </section>
  );
}
