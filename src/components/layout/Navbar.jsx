import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import Button from '../ui/Button';
import './Navbar.css';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar glass-panel">
      <div className="navbar-brand">
        <span className="gradient-text">API Dashboard</span>
      </div>
      <div className="navbar-menu">
        <Link to="/dashboard" className="nav-link">Items</Link>
        {user?.role === 'super_admin' && (
          <Link to="/admin" className="nav-link">Usuarios</Link>
        )}
      </div>
      <div className="navbar-actions">
        {user && <span className="user-greeting">Hola, {user.username}</span>}
        <Button variant="secondary" onClick={handleLogout}>Salir</Button>
      </div>
    </nav>
  );
};

export default Navbar;
