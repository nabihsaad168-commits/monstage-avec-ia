
import { Link, useNavigate, useParams } from "react-router-dom";
import { obtenirOffres, obtenirCandidatures, sauvegarderCandidatures } from "../services/api";

export default function JobDetails({ utilisateur, notifier }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const offre = obtenirOffres().find((o) => o.id === Number(id));

  function postuler() {
    if (!utilisateur) {
      notifier("info", "Connexion requise", "Connectez-vous pour postuler.");
      navigate("/connexion");
      return;
    }

    const candidatures = obtenirCandidatures();

    const dejaPostule = candidatures.some(
      (c) => c.jobId === offre.id && c.email === utilisateur.email
    );

    if (dejaPostule) {
      notifier("error", "Déjà envoyé", "Vous avez déjà postulé à cette offre.");
      return;
    }

    candidatures.push({
      id: Date.now(),
      jobId: offre.id,
      email: utilisateur.email,
      titre: offre.titre,
      entreprise: offre.entreprise,
      date: new Date().toLocaleDateString("fr-FR"),
      statut: "En attente"
    });

    sauvegarderCandidatures(candidatures);

    notifier("success", "Candidature enregistrée", "Votre candidature de démonstration a été ajoutée.");
  }

  if (!offre) {
    return (
      <section className="section empty-state">
        <h2>Offre introuvable</h2>
        <Link to="/stages" className="text-link">Retour aux offres</Link>
      </section>
    );
  }

  return (
    <section className="section page-section">
      <Link to="/stages" className="text-link">← Retour aux offres</Link>

      <article className="details-card">
        <div className="company-avatar large-avatar">
          {offre.entreprise.charAt(0)}
        </div>

        <span className="job-location">{offre.ville}</span>
        <h1>{offre.titre}</h1>
        <h3>{offre.entreprise}</h3>

        <div className="details-meta">
            <span>{offre.filiere}</span>    
          <span>{offre.ville}</span>
          <span>{offre.duree}</span>
          <span>{offre.type}</span>
        </div>

        <h2>Description du stage</h2>
        <p>{offre.description}</p>

        <h2>Compétences recherchées</h2>
        <div className="skill-list">
          {offre.competences.map((c) => <span key={c}>{c}</span>)}
        </div>

        <button className="btn btn-primary" onClick={postuler}>
          Postuler maintenant →
        </button>
      </article>
    </section>
  );
}
