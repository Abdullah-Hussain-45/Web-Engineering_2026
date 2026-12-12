// src/components/Button.jsx
export default function Button({
  children,
  variant = "primary", // primary | secondary | danger
  size = "md",         // sm | md | lg
  disabled = false,
  icon = null,
  ...rest
}) {
  return (
    <button
      className={`btn btn--${variant} btn--${size}`}
      disabled={disabled}
      {...rest}
    >
      {icon && <span className="btn-icon">{icon}</span>}
      {children}
    </button>
  );
}