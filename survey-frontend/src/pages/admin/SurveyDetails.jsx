import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import API from "../../api/axios";
import "./AdminLayout.css";

function SurveyDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [survey, setSurvey] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    setLoading(true);
    API.get(`/surveys/${id}`)
      .then((res) => setSurvey(res.data))
      .catch(() => setError("Impossible de charger l'enquête."))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return <div className="admin-panel">Chargement de l'enquête...</div>;
  }

  if (!survey) {
    return <div className="admin-panel">Enquête introuvable.</div>;
  }

  return (
    <>
      <header className="admin-header">
        <div>
          <p className="admin-label">SurveyPro</p>
          <h1>Détails de l'enquête</h1>
          <p className="admin-subtitle">Visualisez les informations complètes de cette enquête.</p>
        </div>
        <div className="admin-meta">
          <button className="admin-button--secondary" type="button" onClick={() => navigate("/surveys")}>Retour</button>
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

      <section className="admin-panel">
        <div className="admin-field">
          <label>Titre</label>
          <p>{survey.title}</p>
        </div>
        <div className="admin-field">
          <label>Description</label>
          <p>{survey.description || "Aucune description"}</p>
        </div>
        <div className="admin-field">
          <label>Statut</label>
          <p>{survey.status}</p>
        </div>
        <div className="admin-grid admin-grid--cards">
          <div className="admin-card admin-card--accent">
            <strong>{survey.start_date || "-"}</strong>
            <span>Date de début</span>
          </div>
          <div className="admin-card admin-card--accent">
            <strong>{survey.end_date || "-"}</strong>
            <span>Date de fin</span>
          </div>
        </div>

        <section className="admin-panel admin-panel--chart">
          <h2>Questions attachées</h2>
          {survey.questions?.length > 0 ? (
            <ul className="survey-detail-list">
              {survey.questions.map((question) => (
                <li key={question.id}>
                  <strong>{question.question_text}</strong>
                  <div>{question.question_type}</div>
                </li>
              ))}
            </ul>
          ) : (
            <p>Aucune question ajoutée pour cette enquête.</p>
          )}
        </section>
      </section>
    </>
  );
}

export default SurveyDetails;
