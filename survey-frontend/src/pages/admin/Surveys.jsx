import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../../api/axios";
import "./AdminLayout.css";

function Surveys() {
  const [surveys, setSurveys] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const fetchSurveys = () => {
    setLoading(true);
    API.get("/surveys")
      .then((res) => setSurveys(res.data))
      .catch(() => setError("Impossible de charger les enquêtes."))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchSurveys();
  }, []);

  const deleteSurvey = (id) => {
    if (window.confirm("Supprimer cette enquête ?")) {
      API.delete(`/surveys/${id}`)
        .then(() => fetchSurveys())
        .catch(() => setError("Impossible de supprimer l'enquête."));
    }
  };

  return (
    <>
      <header className="admin-header">
        <div>
          <p className="admin-label">SurveyPro</p>
          <h1>Enquêtes</h1>
          <p className="admin-subtitle">
            Gérez vos enquêtes publiées, brouillons et résultats depuis une interface claire.
          </p>
        </div>
        <div className="admin-meta">
          <button className="admin-button" type="button" onClick={() => navigate("/create-survey")}>
            + Créer une enquête
          </button>
          <span className="admin-status">Admin</span>
          <span>{new Date().toLocaleDateString("fr-FR", {
              weekday: "long",
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </span>
        </div>
      </header>

      {error && <div className="admin-error">{error}</div>}

      <section className="admin-panel">
        {loading ? (
          <p>Chargement des enquêtes...</p>
        ) : (
          <div className="admin-table-panel admin-table-panel--full">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Titre</th>
                  <th>Statut</th>
                  <th>Date début</th>
                  <th>Date fin</th>
                  <th>Réponses</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {surveys.map((survey) => (
                  <tr key={survey.id}>
                    <td>{survey.title}</td>
                    <td>
                      <span className={`status-pill status-${survey.status}`}>
                        {survey.status === "active"
                          ? "Active"
                          : survey.status === "draft"
                          ? "Brouillon"
                          : "Fermée"}
                      </span>
                    </td>
                    <td>{survey.start_date || "-"}</td>
                    <td>{survey.end_date || "-"}</td>
                    <td>{survey.responses ?? 0}</td>
                    <td className="table-actions">
                      <button className="admin-button admin-button--secondary" type="button" onClick={() => navigate(`/surveys/${survey.id}`)}>
                        Voir
                      </button>
                      <button className="admin-button admin-button--edit" type="button" onClick={() => navigate(`/edit-survey/${survey.id}`)}>
                        Modifier
                      </button>
                      <button className="admin-button--delete" type="button" onClick={() => deleteSurvey(survey.id)}>
                        Supprimer
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </>
  );
}

export default Surveys;
