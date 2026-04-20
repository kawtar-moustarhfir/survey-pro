import { useEffect, useState } from "react";
import API from "../../api/axios";
import "./AdminLayout.css";

function Questions() {
  const [questions, setQuestions] = useState([]);
  const [surveys, setSurveys] = useState([]);
  const [surveyId, setSurveyId] = useState("");
  const [questionText, setQuestionText] = useState("");
  const [questionOrder, setQuestionOrder] = useState(1);
  const [type, setType] = useState("text");
  const [options, setOptions] = useState([""]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [editingQuestionId, setEditingQuestionId] = useState(null);

  const fetchQuestions = () => {
    setLoading(true);
    API.get("/questions")
      .then((res) => setQuestions(res.data))
      .catch(() => setError("Impossible de charger les questions."))
      .finally(() => setLoading(false));
  };

  const fetchSurveys = () => {
    API.get("/surveys")
      .then((res) => setSurveys(res.data))
      .catch(() => setError("Impossible de charger la liste des enquêtes."));
  };

  useEffect(() => {
    fetchSurveys();
    fetchQuestions();
  }, []);

  const resetForm = () => {
    setEditingQuestionId(null);
    setSurveyId("");
    setQuestionText("");
    setQuestionOrder(1);
    setType("text");
    setOptions([""]);
    setError("");
  };

  const addOption = () => {
    setOptions([...options, ""]);
  };

  const handleOptionChange = (value, index) => {
    const newOptions = [...options];
    newOptions[index] = value;
    setOptions(newOptions);
  };

  const buildErrorMessage = (errorResponse) => {
    if (!errorResponse) {
      return "Impossible d'enregistrer la question. Réessayez.";
    }

    const data = errorResponse.data;
    if (data?.message) {
      return data.message;
    }

    if (data?.errors) {
      return Object.values(data.errors).flat().join(" ");
    }

    return "Impossible d'enregistrer la question. Réessayez.";
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    const payload = {
      survey_id: surveyId,
      question_text: questionText,
      question_type: type,
      question_order: questionOrder || 1,
      options: type === "single_choice" ? options.filter((opt) => opt.trim().length > 0) : [],
    };

    const request = editingQuestionId
      ? API.put(`/questions/${editingQuestionId}`, payload)
      : API.post("/questions", payload);

    request
      .then(() => {
        resetForm();
        fetchQuestions();
      })
      .catch((err) => setError(buildErrorMessage(err.response)));
  };

  const handleEdit = (question) => {
    setEditingQuestionId(question.id);
    setSurveyId(question.survey_id);
    setQuestionText(question.question_text);
    setQuestionOrder(question.question_order || 1);
    setType(question.question_type);
    setOptions(question.options?.map((option) => option.option_text) || [""]);
    setError("");
  };

  const handleDelete = (id) => {
    if (window.confirm("Supprimer cette question ?")) {
      API.delete(`/questions/${id}`)
        .then(() => fetchQuestions())
        .catch(() => setError("Impossible de supprimer la question."));
    }
  };

  return (
    <>
      <header className="admin-header">
        <div>
          <p className="admin-label">SurveyPro</p>
          <h1>Gestion des questions</h1>
          <p className="admin-subtitle">
            Consultez, modifiez ou ajoutez des questions pour vos enquêtes.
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
            <label htmlFor="survey-id">Enquête</label>
            <select
              id="survey-id"
              value={surveyId}
              onChange={(e) => setSurveyId(e.target.value)}
              required
            >
              <option value="">Sélectionnez une enquête</option>
              {surveys.map((survey) => (
                <option key={survey.id} value={survey.id}>
                  {survey.title}
                </option>
              ))}
            </select>
          </div>

          <div className="admin-field">
            <label htmlFor="question-order">Ordre d'affichage</label>
            <input
              id="question-order"
              type="number"
              min="1"
              value={questionOrder}
              onChange={(e) => setQuestionOrder(Number(e.target.value))}
              required
            />
          </div>

          <div className="admin-field">
            <label htmlFor="question-text">Question</label>
            <input
              id="question-text"
              placeholder="Question"
              value={questionText}
              onChange={(e) => setQuestionText(e.target.value)}
              required
            />
          </div>

          <div className="admin-field">
            <label htmlFor="question-type">Type de question</label>
            <select id="question-type" value={type} onChange={(e) => setType(e.target.value)}>
              <option value="text">Texte</option>
              <option value="yes_no">Oui / Non</option>
              <option value="rating">Échelle 1-5</option>
              <option value="single_choice">Choix unique</option>
            </select>
          </div>

          {type === "single_choice" && (
            <div className="admin-field">
              <label>Options de réponse</label>
              {options.map((opt, index) => (
                <input
                  key={index}
                  placeholder={`Option ${index + 1}`}
                  value={opt}
                  onChange={(e) => handleOptionChange(e.target.value, index)}
                  required
                />
              ))}
              <button className="admin-button admin-button--secondary" type="button" onClick={addOption}>
                + Ajouter une option
              </button>
            </div>
          )}

          <div className="admin-actions admin-actions--stack">
            <button className="admin-button" type="submit">
              {editingQuestionId ? "Mettre à jour" : "Ajouter"} la question
            </button>
            {editingQuestionId && (
              <button className="admin-button admin-button--secondary" type="button" onClick={resetForm}>
                Annuler
              </button>
            )}
          </div>
        </form>
      </section>

      <section className="admin-panel admin-table-panel--full">
        <div className="admin-header">
          <h2>Questions enregistrées</h2>
        </div>

        {loading ? (
          <p>Chargement des questions...</p>
        ) : (
          <table className="admin-table">
            <thead>
              <tr>
                <th>Ordre</th>
                <th>ID</th>
                <th>Enquête</th>
                <th>Question</th>
                <th>Type</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {questions.map((question) => (
                <tr key={question.id}>
                  <td>{question.question_order}</td>
                  <td>{question.id}</td>
                  <td>{question.survey?.title || question.survey_id}</td>
                  <td>{question.question_text}</td>
                  <td>{question.question_type}</td>
                  <td className="table-actions">
                    <button className="admin-button admin-button--edit" type="button" onClick={() => handleEdit(question)}>
                      Modifier
                    </button>
                    <button className="admin-button admin-button--delete" type="button" onClick={() => handleDelete(question.id)}>
                      Supprimer
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>
    </>
  );
}

export default Questions;
