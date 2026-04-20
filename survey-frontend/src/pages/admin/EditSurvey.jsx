import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import API from "../../api/axios";
import "./AdminLayout.css";

function EditSurvey() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState("draft");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    setLoading(true);
    API.get(`/surveys/${id}`)
      .then((res) => {
        const survey = res.data;
        setTitle(survey.title || "");
        setDescription(survey.description || "");
        setStatus(survey.status || "draft");
        setStartDate(survey.start_date || "");
        setEndDate(survey.end_date || "");
      })
      .catch(() => setError("Impossible de charger l'enquête."))
      .finally(() => setLoading(false));
  }, [id]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    API.put(`/surveys/${id}`, {
      title,
      description,
      status,
      start_date: startDate,
      end_date: endDate,
    })
      .then(() => navigate("/surveys"))
      .catch((err) => {
        const response = err.response?.data;
        const validationErrors = response?.errors
          ? Object.values(response.errors).flat().join(" ")
          : null;
        const message = validationErrors || response?.message || "Impossible de mettre à jour l'enquête.";
        setError(message);
      });
  };

  if (loading) {
    return <div className="admin-panel">Chargement de l'enquête...</div>;
  }

  return (
    <>
      <header className="admin-header">
        <div>
          <p className="admin-label">SurveyPro</p>
          <h1>Modifier l'enquête</h1>
          <p className="admin-subtitle">
            Ajustez les détails de l'enquête puis enregistrez vos modifications.
          </p>
        </div>
        <div className="admin-meta">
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
        <form onSubmit={handleSubmit} className="admin-form">
          <div className="admin-field">
            <label htmlFor="survey-title">Titre</label>
            <input
              id="survey-title"
              placeholder="Titre"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>

          <div className="admin-field">
            <label htmlFor="survey-description">Description</label>
            <textarea
              id="survey-description"
              placeholder="Description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>

          <div className="admin-grid admin-grid--split">
            <div className="admin-field">
              <label htmlFor="survey-start">Date de début</label>
              <input
                id="survey-start"
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
              />
            </div>
            <div className="admin-field">
              <label htmlFor="survey-end">Date de fin</label>
              <input
                id="survey-end"
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
              />
            </div>
          </div>

          <div className="admin-field">
            <label htmlFor="survey-status">Statut</label>
            <select id="survey-status" value={status} onChange={(e) => setStatus(e.target.value)}>
              <option value="draft">Brouillon</option>
              <option value="active">Active</option>
              <option value="closed">Fermée</option>
            </select>
          </div>

          <div className="admin-actions admin-actions--stack">
            <button className="admin-button admin-button--save" type="submit">Enregistrer</button>
            <button className="admin-button admin-button--cancel" type="button" onClick={() => navigate("/surveys")}>Annuler</button>
          </div>
        </form>
      </section>
    </>
  );
}

export default EditSurvey;
