import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../../api/axios";
import "./ParticipantLayout.css";

function ParticipantHome() {
  const [surveys, setSurveys] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    setLoading(true);
    API.get("/surveys/active")
      .then((res) => setSurveys(res.data))
      .catch(() => setError("Impossible de charger les enquêtes actives."))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="participant-page">
      <div className="participant-shell">
        <section className="participant-hero">
          <div className="participant-hero__content">
            <p className="participant-label">SurveyPro</p>
            <h1 className="participant-title">Participez à une enquête professionnelle</h1>
            <p className="participant-description">
              Retrouvez ici toutes les enquêtes actives. Votre avis est précieux et vos réponses sont traitées en toute confiance.
            </p>
            <div className="hero-stats">
              <div className="hero-stat">
                <strong>{loading ? "..." : surveys.length}</strong>
                <span>Enquêtes actives</span>
              </div>
              <div className="hero-stat">
                <strong>Rapide</strong>
                <span>Participation en quelques clics</span>
              </div>
              <div className="hero-stat">
                <strong>Sûr</strong>
                <span>Vos réponses sont bien enregistrées</span>
              </div>
            </div>
          </div>
        </section>

        <section className="participant-card participant-card--grid">
          {error && <div className="participant-error">{error}</div>}

          {loading ? (
            <div className="loading-state">Chargement des enquêtes...</div>
          ) : (
            <div className="survey-list">
              {surveys.length === 0 ? (
                <div className="no-surveys-card">
                  <p>Aucune enquête active pour le moment.</p>
                </div>
              ) : (
                surveys.map((survey) => (
                  <article key={survey.id} className="survey-card">
                    <div className="survey-card__body">
                      <div className="survey-card__header">
                        <div>
                          <h2>{survey.title}</h2>
                          <p className="survey-card__subtitle">{survey.description}</p>
                        </div>
                        <span className={`survey-pill survey-pill--${survey.status}`}>
                          {survey.status}
                        </span>
                      </div>
                      <div className="survey-meta">
                        <span>{survey.start_date || "Début inconnu"}</span>
                        <span>{survey.end_date || "Fin inconnue"}</span>
                      </div>
                    </div>
                    <button className="submit-button submit-button--primary" type="button" onClick={() => navigate(`/survey/${survey.id}`)}>
                      Participer
                    </button>
                  </article>
                ))
              )}
            </div>
          )}
        </section>

        <section className="participant-section participant-section--features">
          <div className="section-heading">
            <p className="participant-label">Comment ça marche</p>
            <h2>Participez simplement, rapidement et en toute sécurité</h2>
            <p className="section-description">Sélectionnez un sondage, répondez aux questions et envoyez vos réponses. Tout est enregistré immédiatement.</p>
          </div>
          <div className="feature-grid">
            <div className="feature-card">
              <strong>Interface claire</strong>
              <p>Une présentation moderne pour s'inscrire et répondre facilement.</p>
            </div>
            <div className="feature-card">
              <strong>Réponses sécurisées</strong>
              <p>Toutes les réponses sont centralisées pour un traitement fiable.</p>
            </div>
            <div className="feature-card">
              <strong>Résultats utiles</strong>
              <p>Vos commentaires alimentent des décisions plus pertinentes.</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export default ParticipantHome;
