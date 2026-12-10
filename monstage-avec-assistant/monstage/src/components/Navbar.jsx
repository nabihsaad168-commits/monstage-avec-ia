
import { Link, NavLink, useNavigate } from "react-router-dom";

export default function Navbar({ utilisateur, setUtilisateur }) {
  const navigate = useNavigate();

  function deconnexion() {
    localStorage.removeItem("sf_session");
    setUtilisateur(null);
    navigate("/connexion");
  }

  return (
    <nav className="navbar">
      <Link to="/" className="logo">
        Stage<span>Finder</span>
      </Link>

      <div className="nav-links">
        <NavLink to="/">Accueil</NavLink>
        <NavLink to="/stages">Offres de stage</NavLink>

        {utilisateur && (
          <NavLink to="/candidatures">Mes candidatures</NavLink>
        )}
      </div>

      <div className="nav-actions">
        {utilisateur ? (
          <>
            <span className="user-name">{utilisateur.nom}</span>
            <button className="btn btn-outline" onClick={deconnexion}>
              Déconnexion
            </button>
          </>
        ) : (
          <>
            <Link to="/connexion" className="login-link">
              Connexion
            </Link>
            <Link to="/inscription" className="btn btn-primary">
              Inscription
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}
