
import { Link } from "react-router-dom";
import { obtenirOffres } from "../services/api";

export default function Home() {
  const offres = obtenirOffres().slice(0, 3);

  return (
    <>
      <section className="hero">
        <div className="hero-content">
          <span className="eyebrow">VOTRE CARRIÈRE COMMENCE ICI</span>

          <h1>
            Trouvez le stage qui
            <span> construit votre avenir.</span>
          </h1>

          <p>
            Découvrez des opportunités, développez vos compétences
            et préparez votre entrée dans le monde professionnel.
          </p>

          <div className="hero-actions">
            <Link to="/stages" className="btn btn-primary">
              Explorer les stages →
            </Link>
            <Link to="/inscription" className="btn btn-outline">
              Créer un compte
            </Link>
          </div>

          <div className="hero-stats">
            <div><strong>4+</strong><span>Offres démo</span></div>
            <div><strong>100%</strong><span>Accessible en démo</span></div>
            <div><strong>IA</strong><span>Assistant étudiant</span></div>
          </div>
        </div>

        <div className="hero-card">
          <div className="hero-card-top">
            <span>OPPORTUNITÉ DU MOMENT</span>
            <span className="status-dot">●</span>
          </div>

          <div className="hero-card-icon">SF</div>
          <h2>Développeur Web</h2>
          <p>Stage · Casablanca</p>

          <div className="skill-list">
            <span>React</span><span>JavaScript</span><span>CSS</span>
          </div>

          <Link to="/stages" className="btn btn-primary btn-full">
            Voir les opportunités
          </Link>
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <div>
            <span className="eyebrow">OPPORTUNITÉS</span>
            <h2>Stages récemment ajoutés</h2>
          </div>
          <Link to="/stages" className="text-link">Toutes les offres →</Link>
        </div>

        <div className="jobs-grid">
          {offres.map((offre) => (
            <article className="job-card" key={offre.id}>
              <div className="company-avatar">
                {offre.entreprise.charAt(0)}
              </div>
              <span className="job-location">{offre.ville}</span>
              <h3>{offre.titre}</h3>
              <p className="muted">{offre.entreprise}</p>
              <p>{offre.description}</p>
              <Link
                to={`/stages/${offre.id}`}
                className="text-link"
              >
                Découvrir le stage →
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="cta-section">
        <h2>Besoin d'aide pour votre recherche ?</h2>
        <p>Notre assistant de démonstration vous aide à préparer votre recherche.</p>
        <Link to="/assistant" className="btn btn-light">
          Découvrir l'assistant →
        </Link>
      </section>
    </>
  );
}
