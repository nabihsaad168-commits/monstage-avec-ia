
export default function Footer() {
  return (
    <footer className="footer">
      <div>
        <h3>StageFinder</h3>
        <p>Le premier pas vers votre avenir professionnel.</p>
      </div>

      <p>© {new Date().getFullYear()} StageFinder — Projet étudiant.</p>
    </footer>
  );
}
