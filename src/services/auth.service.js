import axios from 'axios';

const API_URL = 'http://localhost:3000/users';

export const loginUser = async (credentials) => {
  // Para propósitos de este MOCK con json-server,
  // buscaremos el usuario en la "base de datos". En la vida real, el backend verifica esto.
  const response = await axios.get(API_URL);
  const users = response.data;
  
  const user = users.find(u => u.username === credentials.username && u.password === credentials.password);
  
  if (user) {
    if (user.account_locked) {
      throw { response: { data: { message: 'Cuenta bloqueada. Contacte al super administrador.' } } };
    }
    // Generamos un token "falso" que el frontend pueda decodificar
    return { token: `mock_${user.role}_jwt_token_${user.id}` };
  } else {
    throw { response: { data: { message: 'Credenciales inválidas' } } };
  }
};
