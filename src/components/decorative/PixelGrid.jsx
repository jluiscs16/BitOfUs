import "./PixelGrid.css";

function PixelGrid() {
  return (
    <div className="pixel-grid__wrapper" aria-hidden="true">
      <div className="pixel-grid__frame">
        <div className="pixel-grid__frame-bar">
          <span className="pixel-grid__frame-dot"></span>
          <span className="pixel-grid__frame-dot"></span>
          <span className="pixel-grid__frame-dot"></span>
          <span className="pixel-grid__frame-label">story_grid.px</span>
        </div>

        <div className="pixel-grid__cells">
          <span className="pixel-grid__cell pixel-grid__cell--accent"></span>
          <span className="pixel-grid__cell pixel-grid__cell--muted"></span>
          <span className="pixel-grid__cell pixel-grid__cell--soft"></span>
          <span className="pixel-grid__cell pixel-grid__cell--accent"></span>
          <span className="pixel-grid__cell"></span>

          <span className="pixel-grid__cell pixel-grid__cell--soft"></span>
          <span className="pixel-grid__cell pixel-grid__cell--accent"></span>
          <span className="pixel-grid__cell pixel-grid__cell--accent"></span>
          <span className="pixel-grid__cell pixel-grid__cell--accent"></span>
          <span className="pixel-grid__cell pixel-grid__cell--soft"></span>

          <span className="pixel-grid__cell pixel-grid__cell--accent"></span>
          <span className="pixel-grid__cell pixel-grid__cell--accent"></span>
          <span className="pixel-grid__cell pixel-grid__cell--accent"></span>
          <span className="pixel-grid__cell pixel-grid__cell--accent"></span>
          <span className="pixel-grid__cell pixel-grid__cell--accent"></span>

          <span className="pixel-grid__cell"></span>
          <span className="pixel-grid__cell pixel-grid__cell--accent"></span>
          <span className="pixel-grid__cell pixel-grid__cell--accent"></span>
          <span className="pixel-grid__cell pixel-grid__cell--accent"></span>
          <span className="pixel-grid__cell"></span>

          <span className="pixel-grid__cell"></span>
          <span className="pixel-grid__cell pixel-grid__cell--muted"></span>
          <span className="pixel-grid__cell pixel-grid__cell--accent"></span>
          <span className="pixel-grid__cell pixel-grid__cell--muted"></span>
          <span className="pixel-grid__cell"></span>
        </div>
      </div>
    </div>
  );
}

export default PixelGrid;
