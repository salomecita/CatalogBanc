// Componente reutilizable que aplica la misma estructura a varios botones.
function Button({ children, variant = 'primary', className = '', ...props }) {
  return (
    <button className={`button button-${variant} ${className}`} type="button" {...props}>
      {children}
    </button>
  )
}

export default Button
