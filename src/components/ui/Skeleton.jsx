import "./Skeleton.css";

function Skeleton({ loading = true, className = "", children }) {
  if (!loading) {
    return children;
  }

  return (
    <div className={`skeleton-wrap ${className}`} aria-hidden="true">
      <div className="skeleton-wrap__content">{children}</div>
      <span className="skeleton skeleton-wrap__overlay" />
    </div>
  );
}

export default Skeleton;