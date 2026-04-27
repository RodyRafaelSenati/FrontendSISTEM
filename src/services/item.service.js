// SIMULACIÓN DE DATOS MIENTRAS SE CONECTA EL BACKEND
export const getItems = async () => {
  // Cuando conecte el backend, esto será:
  // return await axios.get('http://localhost:3000/api/items', headers...);
  
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        { id: 1, nombre: 'Laptop', descripcion: 'Mock de laptop', estado: true },
        { id: 2, nombre: 'Mouse', descripcion: 'Mock de mouse', estado: true }
      ]);
    }, 800);
  });
};
