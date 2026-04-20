import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../../api/axios";
import "./AdminLayout.css";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

function Results() {
  const [stats, setStats] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    API.get("/dashboard")
      .then((res) => setStats(res.data || {}))
      .catch(() => setError("Impossible de charger les résultats."))
      .finally(() => setLoading(false));
  }, []);

  const barData = [
    {
      name: 'Enquêtes',
      value: stats.total_surveys ?? 0,
    },
    {
      name: 'Réponses',
      value: stats.total_responses ?? 0,
    },
    {
      name: 'Note moyenne',
      value: stats.average_rating ?? 0,
    },
    {
      name: 'Taux Oui (%)',
      value: stats.yes_rate ?? 0,
    },
  ];

  const pieData = [
    { name: 'Oui', value: stats.yes_rate ?? 0, color: '#4caf50' },
    { name: 'Non', value: 100 - (stats.yes_rate ?? 0), color: '#f44336' },
  ];

  const cards = [
    {
      label: 'Enquêtes',
      value: stats.total_surveys ?? '—',
    },
    {
      label: 'Réponses',
      value: stats.total_responses ?? '—',
    },
    {
      label: 'Note moyenne',
      value: stats.average_rating !== undefined ? `${stats.average_rating.toFixed(1)} / 5` : '—',
    },
    {
      label: 'Taux Oui',
      value: stats.yes_rate !== undefined ? `${stats.yes_rate}%` : '—',
    },
  ];

  return (
    <>
      <header className="admin-header">
        <div>
          <p className="admin-label">SurveyPro</p>
          <h1>Résultats</h1>
          <p className="admin-subtitle">
            Visualisez les tendances et les principaux chiffres de vos enquêtes.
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
        {cards.map((card) => (
          <div key={card.label} className="admin-card admin-card--accent">
            <strong>{loading ? "..." : card.value}</strong>
            <span>{card.label}</span>
          </div>
        ))}
      </div>

      <div className="admin-grid admin-grid--split">
        <section className="admin-panel admin-panel--chart">
          <h2>Performance des enquêtes</h2>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={barData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="value" fill="#ff9760" />
            </BarChart>
          </ResponsiveContainer>
        </section>

        <section className="admin-panel admin-panel--chart">
          <h2>Répartition Oui/Non</h2>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {pieData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </section>
      </div>
    </>
  );
}

export default Results;
