import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { getItems, createItem, updateItem, deleteItem } from '../../services/item.service';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import Modal from '../../components/ui/Modal';
import toast from 'react-hot-toast';
import './ItemsCrud.css';

const ItemsCrud = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Modal states
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { register, handleSubmit, reset, setValue, formState: { errors } } = useForm();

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

  const openModal = (item = null) => {
    setEditingItem(item);
    if (item) {
      setValue('nombre', item.nombre);
      setValue('descripcion', item.descripcion);
      setValue('estado', item.estado);
    } else {
      reset();
      setValue('estado', true);
    }
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingItem(null);
    reset();
  };

  const onSubmit = async (data) => {
    setIsSubmitting(true);
    try {
      if (editingItem) {
        await updateItem(editingItem.id, data);
        toast.success('Item actualizado');
      } else {
        await createItem(data);
        toast.success('Item creado');
      }
      fetchItems();
      closeModal();
    } catch (error) {
      toast.error(editingItem ? 'Error al actualizar item' : 'Error al crear item');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('¿Estás seguro de eliminar este item?')) {
      try {
        await deleteItem(id);
        toast.success('Item eliminado');
        fetchItems();
      } catch (error) {
        toast.error('Error al eliminar item');
      }
    }
  };

  return (
    <div className="crud-container glass-panel">
      <div className="crud-header">
        <h2>Gestión de Items</h2>
        <Button onClick={() => openModal()}>+ Nuevo Item</Button>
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
                <th style={{textAlign: 'right'}}>Acciones</th>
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
                  <td style={{textAlign: 'right'}}>
                    <Button 
                      variant="secondary" 
                      style={{ padding: '0.4rem 0.8rem', fontSize: '0.875rem', marginRight: '0.5rem' }}
                      onClick={() => openModal(item)}
                    >
                      Editar
                    </Button>
                    <Button 
                      variant="secondary" 
                      style={{ padding: '0.4rem 0.8rem', fontSize: '0.875rem', borderColor: '#ef4444', color: '#ef4444' }}
                      onClick={() => handleDelete(item.id)}
                    >
                      Eliminar
                    </Button>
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

      <Modal isOpen={isModalOpen} onClose={closeModal} title={editingItem ? 'Editar Item' : 'Nuevo Item'}>
        <form onSubmit={handleSubmit(onSubmit)} className="form-layout" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <Input 
            label="Nombre" 
            id="nombre" 
            {...register('nombre', { required: 'El nombre es requerido' })}
            error={errors.nombre?.message}
          />
          <Input 
            label="Descripción" 
            id="descripcion" 
            {...register('descripcion', { required: 'La descripción es requerida' })}
            error={errors.descripcion?.message}
          />
          <div className="input-wrapper" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '0.5rem' }}>
            <input 
              type="checkbox" 
              id="estado" 
              {...register('estado')}
            />
            <label htmlFor="estado" className="input-label" style={{ margin: 0 }}>Item Activo</label>
          </div>
          
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem', marginTop: '1.5rem' }}>
            <Button type="button" variant="secondary" onClick={closeModal}>Cancelar</Button>
            <Button type="submit" isLoading={isSubmitting}>Guardar</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default ItemsCrud;
