import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import { Toaster } from 'react-hot-toast';

// Componentes
import Layout from './components/layout/Layout';
import Login from './pages/auth/Login';
import ItemsCrud from './pages/dashboard/ItemsCrud';

// Guard para rutas protegidas
const ProtectedRoute = ({ children, roles }) => {
  const { user, loading } = useAuth();
  
  if (loading) return null; // o un spinner global
  
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (roles && !roles.includes(user.role)) {
    return <Navigate to="/dashboard" replace />;
  }

  return children;
};

function App() {
  return (
    <BrowserRouter>
      <Toaster position="top-right" toastOptions={{
        style: {
          background: '#1e293b',
          color: '#fff',
          borderRadius: '8px',
        }
      }} />
      <Routes>
        <Route path="/login" element={<Login />} />
        
        <Route element={
          <ProtectedRoute>
            <Layout />
          </ProtectedRoute>
        }>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="/dashboard" element={<ItemsCrud />} />
          <Route path="/admin" element={
            <ProtectedRoute roles={['super_admin']}>
              <div style={{ padding: '2rem' }}>
                <h1 className="gradient-text">Panel de Super Administrador</h1>
                <p className="text-muted">Gestión de usuarios y desbloqueo de cuentas. (Módulo en construcción)</p>
              </div>
            </ProtectedRoute>
          } />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
