import { useNavigate } from "react-router-dom";
import "./admin/AdminLayout.css";

function NotFound() {
  const navigate = useNavigate();

  return (
    <div className="admin-page">
      <div className="admin-shell">
        <section className="admin-panel">
          <h1>404 — Page introuvable</h1>
          <p className="admin-subtitle">
            La page que vous recherchez n’existe pas. Utilisez le bouton ci-dessous pour revenir à l’accueil.
          </p>
          <button className="admin-button" type="button" onClick={() => navigate("/")}>Retour à l’accueil</button>
        </section>
      </div>
    </div>
  );
}

export default NotFound;
