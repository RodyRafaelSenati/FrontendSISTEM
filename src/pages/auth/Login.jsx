import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { loginUser } from '../../services/auth.service';
import { useAuth } from '../../context/AuthContext';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';

const Login = () => {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const { login } = useAuth();

  const onSubmit = async (data) => {
    setIsLoading(true);
    try {
      const response = await loginUser(data);
      login(response.token);
      toast.success('¡Bienvenido!');
      navigate('/dashboard');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Error al iniciar sesión');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card glass-panel">
        <div>
          <h1 className="gradient-text">Iniciar Sesión</h1>
          <p className="text-muted text-center mb-4">Ingresa tus credenciales para continuar</p>
        </div>
        
        <form onSubmit={handleSubmit(onSubmit)} className="auth-form">
          <Input 
            label="Usuario" 
            id="username" 
            placeholder="admin o superadmin"
            {...register('username', { required: 'El usuario es requerido' })}
            error={errors.username?.message}
          />
          <div className="mt-4"></div>
          <Input 
            label="Contraseña" 
            id="password" 
            type="password"
            placeholder="123456"
            {...register('password', { required: 'La contraseña es requerida' })}
            error={errors.password?.message}
          />
          
          <Button 
            type="submit" 
            className="mt-4" 
            style={{ width: '100%', marginTop: '1.5rem' }}
            isLoading={isLoading}
          >
            Ingresar
          </Button>
        </form>
      </div>
    </div>
  );
};

export default Login;
