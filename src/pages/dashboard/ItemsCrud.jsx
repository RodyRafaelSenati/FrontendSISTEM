import { useState, useEffect } from 'react';
import { getItems } from '../../services/item.service';
import Button from '../../components/ui/Button';
import toast from 'react-hot-toast';
import './ItemsCrud.css';

const ItemsCrud = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchItems();
  }, []);

  const fetchItems = async () => {
    setLoading(true);
    try {
      const data = await getItems();
      setItems(data);
    } catch (error) {
      toast.error('Error al cargar los items');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="crud-container glass-panel">
      <div className="crud-header">
        <h2>Gestión de Items</h2>
        <Button>+ Nuevo Item</Button>
      </div>
      
      {loading ? (
        <div className="loading-state">
          <div className="spinner"></div>
          <p>Cargando items...</p>
        </div>
      ) : (
        <div className="table-responsive">
          <table className="data-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Nombre</th>
                <th>Descripción</th>
                <th>Estado</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {items.map(item => (
                <tr key={item.id}>
                  <td>{item.id}</td>
                  <td>{item.nombre}</td>
                  <td>{item.descripcion}</td>
                  <td>
                    <span className={`status-badge ${item.estado ? 'active' : 'inactive'}`}>
                      {item.estado ? 'Activo' : 'Inactivo'}
                    </span>
                  </td>
                  <td>
                    <Button variant="secondary" style={{ padding: '0.4rem 0.8rem', fontSize: '0.875rem' }}>Editar</Button>
                  </td>
                </tr>
              ))}
              {items.length === 0 && (
                <tr>
                  <td colSpan="5" className="text-center text-muted" style={{ padding: '2rem' }}>
                    No hay items registrados
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default ItemsCrud;
