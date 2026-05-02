import { useState, useEffect } from 'react';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export default function Dashboard({ token, setToken }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const response = await fetch(`${API_URL}/auth/me`, {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });

        if (!response.ok) {
          if (response.status === 401) {
            setToken(null); // Token expired or invalid
          }
          throw new Error('Failed to fetch user data');
        }

        const data = await response.json();
        setUser(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, [token, setToken]);

  const handleLogout = () => {
    setToken(null);
  };

  if (loading) {
    return (
      <div className="auth-container">
        <div className="spinner"></div>
      </div>
    );
  }

  return (
    <div className="container" style={{ padding: '2rem 1.5rem' }}>
      <header className="navbar">
        <a href="#" className="navbar-brand">AppLogo</a>
        <div className="navbar-nav">
          <span style={{ fontWeight: 500 }}>Hello, {user?.username}</span>
          <button onClick={handleLogout} className="btn" style={{ width: 'auto', padding: '0.5rem 1rem' }}>
            Logout
          </button>
        </div>
      </header>

      {error && <div className="error-message">{error}</div>}

      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '2rem', fontWeight: 700, marginBottom: '0.5rem' }}>Dashboard Overview</h1>
        <p style={{ color: 'var(--text-muted)' }}>Welcome to your secure dashboard. Here is your private data.</p>
      </div>

      <div className="dashboard-grid">
        <div className="dashboard-card">
          <h3>Profile Details</h3>
          <p><strong>Username:</strong> {user?.username}</p>
          <p><strong>Email:</strong> {user?.email}</p>
          <p><strong>User ID:</strong> {user?._id}</p>
        </div>
        <div className="dashboard-card">
          <h3>Security</h3>
          <p>Account status: Active</p>
          <p>Password protected: Yes</p>
          <p>Two-factor auth: Disabled</p>
        </div>
        <div className="dashboard-card">
          <h3>Recent Activity</h3>
          <p>Logged in recently.</p>
          <p>No other recent activity.</p>
        </div>
      </div>
    </div>
  );
}
