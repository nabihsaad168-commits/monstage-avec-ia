
import { useEffect } from "react";

export default function CustomAlert({ alerte, fermer }) {
  useEffect(() => {
    if (!alerte) return;

    const timer = setTimeout(fermer, 3500);
    return () => clearTimeout(timer);
  }, [alerte, fermer]);

  if (!alerte) return null;

  return (
    <div className={`custom-alert ${alerte.type || "success"}`}>
      <div className="alert-symbol">
        {alerte.type === "error" ? "!" : "✓"}
      </div>

      <div className="alert-content">
        <strong>{alerte.titre}</strong>
        <p>{alerte.message}</p>
      </div>

      <button
        className="alert-close"
        onClick={fermer}
        aria-label="Fermer l'alerte"
      >
        ×
      </button>
    </div>
  );
}
