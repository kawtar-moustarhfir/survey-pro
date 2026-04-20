import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../../api/axios";
import "./AdminLayout.css";

function CreateSurvey() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState("draft");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    API.post("/surveys", {
      title,
      description,
      status,
      start_date: startDate,
      end_date: endDate,
    })
      .then(() => {
        navigate("/surveys");
      })
      .catch(() => setError("Impossible de créer l'enquête. Réessayez."));
  };

  return (
    <>
      <header className="admin-header">
        <div>
          <p className="admin-label">SurveyPro</p>
          <h1>Créer une enquête</h1>
          <p className="admin-subtitle">
            Créez une nouvelle enquête avec un titre, une description et un statut clair.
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
            <label htmlFor="survey-title">Titre de l'enquête</label>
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
              required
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

export default CreateSurvey;
