import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { obtenirOffres, obtenirCandidatures } from "../services/api";
import "./ChatAssistant.css";

// Adresse du serveur de l'assistant (dossier /server)
const URL_ASSISTANT =
  process.env.REACT_APP_ASSISTANT_URL || "http://localhost:5001";
  

const MESSAGE_ACCUEIL =
  "Bonjour ! Je suis l'assistant StageFinder 👋 Posez-moi vos questions sur le site, les offres de stage ou vos candidatures.";

const SUGGESTIONS = [
  "Comment postuler à un stage ?",
  "Quelles offres à Casablanca ?",
  "Stages en informatique",
  "Comment créer un compte ?"
];

// ---------- Données du site envoyées à Gemini ----------
function construireContexte(utilisateur, pathname) {
  const offres = obtenirOffres();

  const lignes = offres.map(
    (o) =>
      `[${o.id}] ${o.titre} | ${o.entreprise} | ${o.ville} | ${o.filiere} | ${o.duree} | ${o.type} | Compétences : ${o.competences.join(", ")} | ${o.description}`
  );

  let contexte =
    `Nombre d'offres : ${offres.length}\n` +
    `Format : [ID] titre | entreprise | ville | filière | durée | mode | compétences | description\n` +
    lignes.join("\n");

  contexte += `\n\nPage actuelle de l'utilisateur : ${pathname}`;

  const match = pathname.match(/^\/stages\/(\d+)$/);
  if (match) {
    const offre = offres.find((o) => o.id === Number(match[1]));
    if (offre) {
      contexte += `\nL'utilisateur regarde actuellement l'offre [${offre.id}] ${offre.titre} (${offre.entreprise}).`;
    }
  }

  if (utilisateur) {
    contexte += `\n\nUtilisateur connecté : ${utilisateur.nom}`;

    const candidatures = obtenirCandidatures().filter(
      (c) => c.email === utilisateur.email
    );

    contexte += candidatures.length
      ? `\nSes candidatures :\n` +
        candidatures
          .map((c) => `- ${c.titre} (${c.entreprise}) le ${c.date} : ${c.statut}`)
          .join("\n")
      : `\nIl n'a encore envoyé aucune candidature.`;
  } else {
    contexte += `\n\nUtilisateur non connecté (il doit se connecter ou créer un compte pour postuler).`;
  }

  return contexte;
}

// ---------- Mise en forme sûre des réponses (gras, listes, liens internes) ----------
function enLigne(texte, cle, onNavigate) {
  const morceaux = [];
  const regex = /\*\*(.+?)\*\*|\[([^\]]+)\]\((\/[^)\s]*)\)/g;
  let dernier = 0;
  let trouve;
  let i = 0;

  while ((trouve = regex.exec(texte)) !== null) {
    if (trouve.index > dernier) morceaux.push(texte.slice(dernier, trouve.index));

    if (trouve[1]) {
      morceaux.push(<strong key={`${cle}-${i++}`}>{trouve[1]}</strong>);
    } else {
      morceaux.push(
        <Link key={`${cle}-${i++}`} to={trouve[3]} onClick={onNavigate}>
          {trouve[2]}
        </Link>
      );
    }
    dernier = regex.lastIndex;
  }

  if (dernier < texte.length) morceaux.push(texte.slice(dernier));
  return morceaux;
}

function Texte({ texte, onNavigate }) {
  const blocs = [];
  let liste = [];

  const viderListe = () => {
    if (liste.length) {
      blocs.push(<ul key={`ul-${blocs.length}`}>{liste}</ul>);
      liste = [];
    }
  };

  texte.split("\n").forEach((ligne, index) => {
    const propre = ligne.trim();
    const puce = propre.match(/^[-*•]\s+(.*)$/);

    if (puce) {
      liste.push(<li key={index}>{enLigne(puce[1], index, onNavigate)}</li>);
    } else {
      viderListe();
      if (propre) {
        blocs.push(<p key={index}>{enLigne(propre, index, onNavigate)}</p>);
      }
    }
  });

  viderListe();
  return <>{blocs}</>;
}

// ---------- Composant principal ----------
export default function ChatAssistant({ utilisateur }) {
  const { pathname } = useLocation();
  const [ouvert, setOuvert] = useState(false);
  const [saisie, setSaisie] = useState("");
  const [attente, setAttente] = useState(false);
  const [messages, setMessages] = useState([
    { role: "assistant", texte: MESSAGE_ACCUEIL }
  ]);

  const finRef = useRef(null);
  const champRef = useRef(null);

  // Défilement automatique vers le dernier message
  useEffect(() => {
    if (ouvert && finRef.current) {
      finRef.current.scrollIntoView({ behavior: "smooth", block: "end" });
    }
  }, [messages, attente, ouvert]);

  // Focus dans le champ à l'ouverture + fermeture avec Échap
  useEffect(() => {
    if (!ouvert) return;

    champRef.current?.focus();

    function surTouche(e) {
      if (e.key === "Escape") setOuvert(false);
    }
    window.addEventListener("keydown", surTouche);
    return () => window.removeEventListener("keydown", surTouche);
  }, [ouvert]);

  // La page /assistant a déjà son propre assistant : on masque la bulle
  if (pathname === "/assistant") return null;

  function surLien() {
    if (window.innerWidth <= 600) setOuvert(false);
  }

  async function envoyer(texteBrut) {
    const question = (texteBrut ?? saisie).trim();
    if (!question || attente) return;

    const historique = [...messages, { role: "user", texte: question }];

    setMessages(historique);
    setSaisie("");
    setAttente(true);

    const controle = new AbortController();
    const minuteur = setTimeout(() => controle.abort(), 30000);

    try {
      const reponse = await fetch(`${URL_ASSISTANT}/api/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: controle.signal,
        body: JSON.stringify({
          messages: historique
            .filter((m) => !m.erreur)
            .map(({ role, texte }) => ({ role, texte })),
          contexte: construireContexte(utilisateur, pathname)
        })
      });

      const donnees = await reponse.json().catch(() => ({}));

      if (!reponse.ok) {
        throw new Error(donnees.erreur || "Une erreur est survenue.");
      }

      setMessages((anciens) => [
        ...anciens,
        { role: "assistant", texte: donnees.reponse }
      ]);
    } catch (erreur) {
      const injoignable =
        erreur.name === "AbortError" || erreur instanceof TypeError;

      setMessages((anciens) => [
        ...anciens,
        {
          role: "assistant",
          erreur: true,
          texte: injoignable
            ? "Impossible de joindre l'assistant pour le moment. Vérifiez que le serveur est lancé (dossier server → npm start)."
            : erreur.message
        }
      ]);
    } finally {
      clearTimeout(minuteur);
      setAttente(false);
    }
  }

  function soumettre(e) {
    e.preventDefault();
    envoyer();
  }

  return (
    <div className="sfa-root">
      {ouvert && (
        <section
          className="sfa-panel"
          role="dialog"
          aria-label="Assistant StageFinder"
        >
          <header className="sfa-header">
            <div className="sfa-avatar">SF</div>

            <div className="sfa-title">
              <strong>Assistant StageFinder</strong>
              <span>
                <i className="sfa-online" /> En ligne · propulsé par Gemini
              </span>
            </div>

            <button
              type="button"
              className="sfa-close"
              onClick={() => setOuvert(false)}
              aria-label="Fermer l'assistant"
            >
              ×
            </button>
          </header>

          <div className="sfa-messages" aria-live="polite">
            {messages.map((m, index) => (
              <div
                key={index}
                className={`sfa-message ${
                  m.role === "user" ? "sfa-user" : "sfa-bot"
                } ${m.erreur ? "sfa-erreur" : ""}`}
              >
                <Texte texte={m.texte} onNavigate={surLien} />
              </div>
            ))}

            {attente && (
              <div className="sfa-message sfa-bot sfa-typing" aria-label="L'assistant écrit">
                <span />
                <span />
                <span />
              </div>
            )}

            {messages.length === 1 && !attente && (
              <div className="sfa-suggestions">
                {SUGGESTIONS.map((s) => (
                  <button key={s} type="button" onClick={() => envoyer(s)}>
                    {s}
                  </button>
                ))}
              </div>
            )}

            <div ref={finRef} />
          </div>

          <form className="sfa-form" onSubmit={soumettre}>
            <input
              ref={champRef}
              value={saisie}
              onChange={(e) => setSaisie(e.target.value)}
              placeholder="Posez votre question..."
              maxLength={500}
              disabled={attente}
              aria-label="Votre message"
            />
            <button
              type="submit"
              disabled={attente || !saisie.trim()}
              aria-label="Envoyer"
            >
              <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                <path
                  d="M3.4 20.4 21 12 3.4 3.6 3.3 10l12.6 2-12.6 2z"
                  fill="currentColor"
                />
              </svg>
            </button>
          </form>
        </section>
      )}

      <button
        type="button"
        className={`sfa-launcher ${ouvert ? "sfa-launcher-ouvert" : ""}`}
        onClick={() => setOuvert((o) => !o)}
        aria-label={ouvert ? "Fermer l'assistant" : "Ouvrir l'assistant"}
        aria-expanded={ouvert}
      >
        <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
          {ouvert ? (
            <path
              d="M6 6l12 12M18 6 6 18"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
              fill="none"
            />
          ) : (
            <path
              d="M4 4h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H9l-5 4v-4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z"
              fill="currentColor"
            />
          )}
        </svg>
        <span className="sfa-launcher-text">Assistant IA</span>
      </button>
    </div>
  );
}
