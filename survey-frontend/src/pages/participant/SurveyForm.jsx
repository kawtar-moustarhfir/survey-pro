import { useEffect, useState } from "react";
import API from "../../api/axios";
import { useParams, useNavigate } from "react-router-dom";
import "./ParticipantLayout.css";

function SurveyForm() {
  const { id } = useParams();

  const [survey, setSurvey] = useState(null);
  const [answers, setAnswers] = useState([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    setLoading(true);
    API.get(`/surveys/${id}`)
      .then((res) => setSurvey(res.data))
      .catch(() => setError("Impossible de charger le sondage. Réessayez plus tard."))
      .finally(() => setLoading(false));
  }, [id]);

  const currentAnswer = (question_id) => {
    const answer = answers.find((item) => item.question_id === question_id);
    return answer ? answer.value : null;
  };

  const handleAnswer = (question_id, value) => {
    setAnswers((prev) => {
      const updated = [...prev];
      const index = updated.findIndex((a) => a.question_id === question_id);

      if (index !== -1) {
        updated[index].value = value;
      } else {
        updated.push({ question_id, value });
      }

      return updated;
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    const formattedAnswers = answers.map((a) => ({
      question_id: a.question_id,
      answer_text: typeof a.value === "string" ? a.value : null,
      answer_value: typeof a.value === "number" ? a.value : null,
    }));

    API.post("/responses", {
      survey_id: id,
      participant_name: name,
      participant_email: email,
      answers: formattedAnswers,
    })
      .then(() => {
        setSuccess("Merci pour votre participation !");
        setAnswers([]);
      })
      .catch(() => setError("Impossible d'envoyer vos réponses. Vérifiez les informations et réessayez."));
  };

  if (loading) {
    return (
      <div className="participant-page">
        <div className="loading-state">Chargement du sondage...</div>
      </div>
    );
  }

  if (!survey) {
    return (
      <div className="participant-page">
        <div className="loading-state">Sondage introuvable.</div>
      </div>
    );
  }

  return (
    <div className="participant-page">
      <div className="participant-shell">
        <div className="participant-actions">
          <button type="button" className="back-button" onClick={() => navigate(-1)}>
            ← Retour aux enquêtes
          </button>
        </div>

        <div className="participant-form-layout">
          <main className="participant-content">
            <header className="participant-header participant-header--form">
              <div className="participant-meta">
                <p className="participant-label">SurveyPro</p>
                <h1 className="participant-title">{survey.title}</h1>
                <p className="participant-description">{survey.description}</p>
              </div>
            </header>

            <div className="participant-card participant-card--main">
              <div className="participant-messages">
                {error && <div className="participant-error">{error}</div>}
                {success && <div className="participant-success">{success}</div>}
              </div>

              <form onSubmit={handleSubmit} className="participant-form">
                <div className="participant-section participant-section--row">
                  <div className="participant-field">
                    <label htmlFor="participant-name">Nom</label>
                    <input
                      id="participant-name"
                      className="participant-input"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Votre nom"
                      required
                    />
                  </div>

                  <div className="participant-field">
                    <label htmlFor="participant-email">Email</label>
                    <input
                      id="participant-email"
                      className="participant-input"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Votre email"
                      required
                    />
                  </div>
                </div>

                <div className="participant-questions">
                  {survey.questions.map((q, index) => (
                    <div className="question-card" key={q.id}>
                      <div className="question-card__header">
                        <span className="question-index">Question {index + 1}</span>
                        <h3>{q.question_text}</h3>
                      </div>
                      <div className="question-options">
                        {q.question_type === "text" && (
                          <input
                            className="participant-input"
                            type="text"
                            placeholder="Votre réponse"
                            value={currentAnswer(q.id) || ""}
                            onChange={(e) => handleAnswer(q.id, e.target.value)}
                          />
                        )}

                        {q.question_type === "yes_no" && (
                          <div className="question-actions">
                            {[
                              { label: "Oui", value: 1 },
                              { label: "Non", value: 0 },
                            ].map((option) => (
                              <button
                                key={option.label}
                                type="button"
                                className={`option-button ${currentAnswer(q.id) === option.value ? "active" : ""}`}
                                onClick={() => handleAnswer(q.id, option.value)}
                              >
                                {option.label}
                              </button>
                            ))}
                          </div>
                        )}

                        {q.question_type === "rating" && (
                          <div className="question-actions question-actions--rating">
                            {[1, 2, 3, 4, 5].map((score) => (
                              <button
                                key={score}
                                type="button"
                                className={`option-button ${currentAnswer(q.id) === score ? "active" : ""}`}
                                onClick={() => handleAnswer(q.id, score)}
                              >
                                {score}
                              </button>
                            ))}
                          </div>
                        )}

                        {q.question_type === "single_choice" && (
                          <div className="question-actions">
                            {q.options.map((opt) => (
                              <label
                                key={opt.id}
                                className={`option-radio ${currentAnswer(q.id) === opt.id ? "active" : ""}`}
                              >
                                <input
                                  type="radio"
                                  name={`q_${q.id}`}
                                  checked={currentAnswer(q.id) === opt.id}
                                  onChange={() => handleAnswer(q.id, opt.id)}
                                />
                                {opt.option_text}
                              </label>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="submit-row">
                  <button className="submit-button" type="submit">
                    Envoyer mes réponses
                  </button>
                </div>
              </form>
            </div>
          </main>

          <aside className="participant-sidebar">
            <div className="participant-card participant-card--sidebar">
              <div className="sidebar-header">
                <p className="participant-label">Récapitulatif</p>
                <h2>{survey.title}</h2>
              </div>
              <div className="sidebar-row">
                <span>Statut</span>
                <strong>{survey.status}</strong>
              </div>
              <div className="sidebar-row">
                <span>Début</span>
                <strong>{survey.start_date || "-"}</strong>
              </div>
              <div className="sidebar-row">
                <span>Fin</span>
                <strong>{survey.end_date || "-"}</strong>
              </div>
              <div className="sidebar-row sidebar-row--notes">
                <p>Remplissez chaque réponse avec soin, puis cliquez sur « Envoyer mes réponses ». Votre participation nous aide à améliorer les enquêtes.</p>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}

export default SurveyForm;