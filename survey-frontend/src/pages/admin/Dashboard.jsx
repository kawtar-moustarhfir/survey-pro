import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../../api/axios";
import "./AdminLayout.css";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

function Dashboard() {
  const [stats, setStats] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    API.get("/dashboard")
      .then((res) => setStats(res.data))
      .catch(() => setError("Impossible de charger les indicateurs. Veuillez réessayer."))
      .finally(() => setLoading(false));
  }, []);

  const chartData = [
    {
      name: 'Enquêtes',
      value: stats.total_surveys !== undefined ? stats.total_surveys : 0,
    },
    {
      name: 'Réponses',
      value: stats.total_responses !== undefined ? stats.total_responses : 0,
    },
    {
      name: 'Note moyenne',
      value: stats.average_rating !== undefined ? stats.average_rating : 0,
    },
    {
      name: 'Taux Oui (%)',
      value: stats.yes_rate !== undefined ? stats.yes_rate : 0,
    },
  ];

  const metricCards = [
    {
      label: "Enquêtes",
      value: stats.total_surveys !== undefined ? stats.total_surveys : "—",
    },
    {
      label: "Réponses",
      value: stats.total_responses !== undefined ? stats.total_responses : "—",
    },
    {
      label: "Note moyenne",
      value: stats.average_rating !== undefined ? `${stats.average_rating.toFixed(1)} / 5` : "—",
    },
    {
      label: "Taux Oui",
      value: stats.yes_rate !== undefined ? `${stats.yes_rate}%` : "—",
    },
  ];

  const recentSurveys = stats.recent_surveys || [];

  return (
    <>
      <header className="admin-header">
        <div>
          <p className="admin-label">SurveyPro</p>
          <h1>Tableau de bord</h1>
          <p className="admin-subtitle">
            Affiche les indicateurs principaux : nombre d'enquêtes, réponses, notes moyennes et accès rapide aux actions.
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

      <div className="admin-grid admin-grid--cards">
        {metricCards.map((card) => (
          <div key={card.label} className="admin-card admin-card--accent">
            <strong>{loading ? "..." : card.value}</strong>
            <span>{card.label}</span>
          </div>
        ))}
      </div>

      <div className="admin-grid admin-grid--split">
        <section className="admin-panel">
          <div className="admin-header">
            <h2>Statistiques récentes</h2>
          </div>
          <div className="admin-chart-panel">
            <ResponsiveContainer width="100%" height={180}>
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="value" fill="#ec4899" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>

        <section className="admin-panel">
          <div className="admin-header">
            <h2>Actions rapides</h2>
          </div>
          <div className="admin-actions admin-actions--stack">
            <button type="button" className="admin-button" onClick={() => navigate("/create-survey")}>Créer une enquête</button>
            <button type="button" className="admin-button admin-button--secondary" onClick={() => navigate("/responses")}>Voir les réponses</button>
            <button type="button" className="admin-button admin-button--accent" onClick={() => navigate("/results")}>Consulter les résultats</button>
          </div>
        </section>
      </div>

      <section className="admin-table-panel admin-table-panel--full">
        <div className="admin-header">
          <h2>Enquêtes récentes</h2>
        </div>
        <table className="admin-table">
          <thead>
            <tr>
              <th>Titre</th>
              <th>Statut</th>
              <th>Réponses</th>
            </tr>
          </thead>
          <tbody>
            {recentSurveys.map((survey) => (
              <tr key={survey.title}>
                <td>{survey.title}</td>
                <td>
                  <span className={`status-pill status-${survey.status}`}>
                    {survey.status === "active"
                      ? "Active"
                      : survey.status === "draft"
                      ? "Brouillon"
                      : "Terminée"}
                  </span>
                </td>
                <td>{survey.responses}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </>
  );
}

export default Dashboard;
