import './Button.css';

const Button = ({ children, variant = 'primary', className = '', isLoading, ...props }) => {
  return (
    <button 
      className={`btn btn-${variant} ${isLoading ? 'loading' : ''} ${className}`} 
      disabled={isLoading || props.disabled}
      {...props}
    >
      {isLoading ? <span className="spinner"></span> : children}
    </button>
  );
};

export default Button;
