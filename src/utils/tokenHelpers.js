export const setToken = (token) => {
  localStorage.setItem('jwt_token', token);
};

export const getToken = () => {
  return localStorage.getItem('jwt_token');
};

export const removeToken = () => {
  localStorage.removeItem('jwt_token');
};

export const decodeTokenMock = (token) => {
  // En un escenario real, usar jwt-decode. 
  // Aquí mockeamos los datos que vendrían en el payload para el frontend inicial.
  if (!token) return null;
  return {
    id: 1,
    username: 'admin',
    role: token.includes('super') ? 'super_admin' : 'admin'
  };
};
