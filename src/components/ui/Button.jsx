import "./Button.css";

function Button({
  id,
  className = "",
  children,
  variant = "primary",
  icon,
  disabled = false,
  onClick,
  type = "button",
  href,
  target,
  title,
  ariaLabel,
  fullWidth = false,
}) {
  const classes = [
    "button",
    `button--${variant}`,
    fullWidth ? "button--full" : "",
    disabled ? "button--disabled" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const content = (
    <>
      {icon && (
        <i className={`fa-solid ${icon} button__icon`} aria-hidden="true"></i>
      )}
      <span className="button__text">{children}</span>
    </>
  );

  if (href) {
    return (
      <a
        id={id}
        className={classes}
        href={disabled ? undefined : href}
        target={target}
        rel={target === "_blank" ? "noreferrer" : undefined}
        title={title}
        aria-label={ariaLabel}
        aria-disabled={disabled || undefined}
        tabIndex={disabled ? -1 : undefined}
        onClick={disabled ? undefined : onClick}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      id={id}
      type={type}
      className={classes}
      disabled={disabled}
      title={title}
      aria-label={ariaLabel}
      onClick={onClick}
    >
      {content}
    </button>
  );
}

export default Button;
