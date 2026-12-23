import "./Button.css";

function Button({
  children,
  variant = "primary",
  icon,
  disabled = false,
  onClick,
}) {
  return (
    <button
      type="button"
      className={`btn btn--${variant}`}
      disabled={disabled}
      onClick={onClick}
    >
      {icon && <i className={`fa-solid ${icon}`} aria-hidden="true"></i>}

      <span>{children}</span>
    </button>
  );
}

export default Button;
