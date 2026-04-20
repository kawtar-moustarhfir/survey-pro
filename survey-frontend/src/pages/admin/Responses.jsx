import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../../api/axios";
import "./AdminLayout.css";

function Responses() {
  const [responses, setResponses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    API.get("/responses")
      .then((res) => setResponses(res.data || []))
      .catch(() => setError("Impossible de charger les réponses."))
      .finally(() => setLoading(false));
  }, []);

  return (
    <>
      <header className="admin-header">
        <div>
          <p className="admin-label">SurveyPro</p>
          <h1>Réponses</h1>
          <p className="admin-subtitle">
            Consultez les réponses soumises par les participants et examinez les détails de chaque enquête.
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
        {loading ? (
          <p>Chargement des réponses...</p>
        ) : (
          <div className="admin-table-panel admin-table-panel--full">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Participant</th>
                  <th>Email</th>
                  <th>Enquête</th>
                  <th>Date</th>
                </tr>
              </thead>
              <tbody>
                {responses.length === 0 ? (
                  <tr>
                    <td colSpan="4">Aucune réponse enregistrée pour le moment.</td>
                  </tr>
                ) : (
                  responses.map((response) => (
                    <tr key={response.id || `${response.survey_id}-${response.participant_email}`}>
                      <td>{response.participant_name || "N/A"}</td>
                      <td>{response.participant_email || "N/A"}</td>
                      <td>{response.survey_title || response.survey_id || "N/A"}</td>
                      <td>{response.created_at ? new Date(response.created_at).toLocaleDateString("fr-FR") : "-"}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </>
  );
}

export default Responses;
