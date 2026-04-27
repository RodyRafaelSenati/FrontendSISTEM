import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { getUsers, createUser, updateUser, deleteUser, unlockUser } from '../../services/user.service';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import Modal from '../../components/ui/Modal';
import toast from 'react-hot-toast';

const UserManagement = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Modal states
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { register, handleSubmit, reset, setValue, formState: { errors } } = useForm();

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const data = await getUsers();
      setUsers(data);
    } catch (error) {
      toast.error('Error al cargar los usuarios');
    } finally {
      setLoading(false);
    }
  };

  const openModal = (user = null) => {
    setEditingUser(user);
    if (user) {
      setValue('username', user.username);
      setValue('password', user.password);
      setValue('role', user.role);
      setValue('account_locked', user.account_locked);
    } else {
      reset();
      setValue('role', 'admin');
      setValue('account_locked', false);
    }
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingUser(null);
    reset();
  };

  const onSubmit = async (data) => {
    setIsSubmitting(true);
    try {
      if (editingUser) {
        await updateUser(editingUser.id, data);
        toast.success('Usuario actualizado');
      } else {
        await createUser(data);
        toast.success('Usuario creado');
      }
      fetchUsers();
      closeModal();
    } catch (error) {
      toast.error(editingUser ? 'Error al actualizar usuario' : 'Error al crear usuario');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('¿Estás seguro de eliminar este usuario?')) {
      try {
        await deleteUser(id);
        toast.success('Usuario eliminado');
        fetchUsers();
      } catch (error) {
        toast.error('Error al eliminar usuario');
      }
    }
  };

  const handleUnlock = async (user) => {
    try {
      await unlockUser(user.id, user);
      toast.success('Usuario desbloqueado');
      fetchUsers();
    } catch (error) {
      toast.error('Error al desbloquear usuario');
    }
  };

  return (
    <div className="crud-container glass-panel">
      <div className="crud-header">
        <h2>Gestión de Usuarios</h2>
        <Button onClick={() => openModal()}>+ Nuevo Usuario</Button>
      </div>
      
      {loading ? (
        <div className="loading-state">
          <div className="spinner"></div>
          <p>Cargando usuarios...</p>
        </div>
      ) : (
        <div className="table-responsive">
          <table className="data-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Usuario</th>
                <th>Rol</th>
                <th>Estado Cuenta</th>
                <th style={{textAlign: 'right'}}>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {users.map(user => (
                <tr key={user.id}>
                  <td>{user.id}</td>
                  <td>{user.username}</td>
                  <td>
                    <span className="status-badge" style={{ backgroundColor: 'rgba(99, 102, 241, 0.1)', color: '#6366f1' }}>
                      {user.role}
                    </span>
                  </td>
                  <td>
                    {user.account_locked ? (
                      <span className="status-badge inactive">Bloqueada</span>
                    ) : (
                      <span className="status-badge active">Activa</span>
                    )}
                  </td>
                  <td style={{textAlign: 'right'}}>
                    {user.account_locked && (
                       <Button 
                        variant="secondary" 
                        style={{ padding: '0.4rem 0.8rem', fontSize: '0.875rem', marginRight: '0.5rem', borderColor: '#10b981', color: '#10b981' }}
                        onClick={() => handleUnlock(user)}
                      >
                        Desbloquear
                      </Button>
                    )}
                    <Button 
                      variant="secondary" 
                      style={{ padding: '0.4rem 0.8rem', fontSize: '0.875rem', marginRight: '0.5rem' }}
                      onClick={() => openModal(user)}
                    >
                      Editar
                    </Button>
                    <Button 
                      variant="secondary" 
                      style={{ padding: '0.4rem 0.8rem', fontSize: '0.875rem', borderColor: '#ef4444', color: '#ef4444' }}
                      onClick={() => handleDelete(user.id)}
                    >
                      Eliminar
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <Modal isOpen={isModalOpen} onClose={closeModal} title={editingUser ? 'Editar Usuario' : 'Nuevo Usuario'}>
        <form onSubmit={handleSubmit(onSubmit)} className="form-layout" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <Input 
            label="Username" 
            id="username" 
            {...register('username', { required: 'El usuario es requerido' })}
            error={errors.username?.message}
          />
          <Input 
            label="Contraseña" 
            id="password" 
            type="password"
            {...register('password', { required: 'La contraseña es requerida' })}
            error={errors.password?.message}
          />
          
          <div className="input-wrapper" style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <label className="input-label">Rol</label>
            <select 
              {...register('role')} 
              className="input-field"
              style={{ backgroundColor: 'var(--bg-input)' }}
            >
              <option value="admin">Administrador</option>
              <option value="super_admin">Super Administrador</option>
            </select>
          </div>

          <div className="input-wrapper" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '0.5rem' }}>
            <input 
              type="checkbox" 
              id="account_locked" 
              {...register('account_locked')}
            />
            <label htmlFor="account_locked" className="input-label" style={{ margin: 0 }}>Cuenta Bloqueada</label>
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

export default UserManagement;
