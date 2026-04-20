import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import './AdminLayout.css';

const AdminLayout = ({ children }) => {
  const location = useLocation();

  const navItems = [
    { path: '/dashboard', label: '📊 Dashboard' },
    { path: '/surveys', label: '📋 Enquêtes' },
    { path: '/create-survey', label: '➕ Créer' },
    { path: '/questions', label: '❓ Questions' },
    { path: '/responses', label: '💬 Réponses' },
    { path: '/results', label: '📈 Résultats' },
  ];

  const handleLogout = () => {
    localStorage.removeItem('token');
    window.location.href = '/';
  };

  return (
    <div className="admin-layout">
      <nav className="sidebar">
        <div className="sidebar-header">
          <h2>SurveyPro</h2>
          <p>Tableau de bord</p>
        </div>
        
        <ul className="sidebar-menu">
          {navItems.map((item) => (
            <li key={item.path}>
              <Link
                to={item.path}
                className={`sidebar-link ${location.pathname === item.path ? 'active' : ''}`}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="sidebar-footer">
          <button className="logout-btn" onClick={handleLogout}>
            🚪 Déconnexion
          </button>
        </div>
      </nav>

      <main className="main-content">
        <div className="admin-shell">
          {children}
        </div>
      </main>
    </div>
  );
};

export default AdminLayout;
