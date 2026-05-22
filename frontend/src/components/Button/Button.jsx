function Button({
  children,
  className = '',
  size = 'md',
  variant = 'primary',
  as: Component = 'button',
  type = 'button',
  ...props
}) {
  const buttonClass = `ui-button ${variant} ${size} ${className}`.trim()

  if (Component === 'button') {
    return (
      <button className={buttonClass} type={type} {...props}>
        {children}
      </button>
    )
  }

  return (
    <Component className={buttonClass} {...props}>
      {children}
    </Component>
  )
}

export default Button
