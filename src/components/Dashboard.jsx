import { useAuth } from '../context/AuthContext';
import './Dashboard.css';

const Dashboard = () => {
  const { user, logout } = useAuth();

  return (
    <div className="dashboard-container">
      <div className="dashboard-card">
        <h1>Welcome to your Dashboard!</h1>
        <div className="user-info">
          <p>
            <strong>Email:</strong> {user?.email || 'N/A'}
          </p>
          {user?.name && (
            <p>
              <strong>Name:</strong> {user.name}
            </p>
          )}
        </div>
        <button onClick={logout} className="logout-button">
          Logout
        </button>
      </div>
    </div>
  );
};

export default Dashboard;

