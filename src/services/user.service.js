// SIMULACIÓN DE DATOS MIENTRAS SE CONECTA EL BACKEND
export const getUsers = async () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        { id: 1, username: 'admin_1', rol: 'admin', account_locked: false },
        { id: 2, username: 'admin_2', rol: 'admin', account_locked: true }
      ]);
    }, 800);
  });
};

export const unlockUser = async (id) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ message: 'Usuario desbloqueado exitosamente' });
    }, 500);
  });
};
