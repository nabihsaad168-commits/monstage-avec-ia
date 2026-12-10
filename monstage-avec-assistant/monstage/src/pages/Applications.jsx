
import { Link } from "react-router-dom";
import {
  obtenirCandidatures,
  sauvegarderCandidatures
} from "../services/api";

export default function Applications({ utilisateur }) {
  const candidatures = obtenirCandidatures().filter(
    (c) => c.email === utilisateur?.email
  );

  return (
    <section className="section page-section">
      <span className="eyebrow">VOTRE ESPACE</span>
      <h1>Mes candidatures</h1>
      <p className="muted">Suivez vos demandes de stage.</p>

      {candidatures.length === 0 ? (
        <div className="empty-state">
          <h3>Aucune candidature pour le moment</h3>
          <p>Explorez les offres pour commencer.</p>
          <Link to="/stages" className="btn btn-primary">
            Voir les offres
          </Link>
        </div>
      ) : (
        <div className="application-list">
          {candidatures.map((c) => (
            <article className="application-card" key={c.id}>
              <div>
                <h3>{c.titre}</h3>
                <p className="muted">{c.entreprise}</p>
                <p>Date de candidature : {c.date}</p>
              </div>

              <span className="application-status">{c.statut}</span>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
