// SIMULACIÓN DE DATOS MIENTRAS SE CONECTA EL BACKEND
export const loginUser = async (credentials) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (credentials.username === 'superadmin' && credentials.password === '123456') {
        resolve({ token: 'mock_super_jwt_token_123' });
      } else if (credentials.username === 'admin' && credentials.password === '123456') {
        resolve({ token: 'mock_admin_jwt_token_456' });
      } else {
        reject({ response: { status: 401, data: { message: 'Credenciales inválidas' } } });
      }
    }, 1000); // Simulando red
  });
};
