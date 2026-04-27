import { createContext, useState, useEffect, useContext } from 'react';
import { getToken, removeToken, setToken, decodeTokenMock } from '../utils/tokenHelpers';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Verificar token al cargar la app
    const token = getToken();
    if (token) {
      const decoded = decodeTokenMock(token);
      setUser(decoded);
    }
    setLoading(false);
  }, []);

  const login = (token) => {
    setToken(token);
    setUser(decodeTokenMock(token));
  };

  const logout = () => {
    removeToken();
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, loading }}>
      {!loading && children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  return useContext(AuthContext);
};
