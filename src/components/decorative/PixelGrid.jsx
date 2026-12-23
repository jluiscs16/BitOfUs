import "./PixelGrid.css"

function PixelGrid() {
    return (
        <div className="hero__visual" aria-hidden="true">
            <div className="pixel-frame">
                <div className="pixel-frame__bar">
                    <span className="pixel-frame__dot"></span>
                    <span className="pixel-frame__dot"></span>
                    <span className="pixel-frame__dot"></span>
                    <span className="pixel-frame__label">story_grid.px</span>
                </div>

                <div className="pixel-grid">
                    <span className="px px--accent"></span>
                    <span className="px px--muted"></span>
                    <span className="px px--soft"></span>
                    <span className="px px--accent"></span>
                    <span className="px"></span>

                    <span className="px px--soft"></span>
                    <span className="px px--accent"></span>
                    <span className="px px--accent"></span>
                    <span className="px px--accent"></span>
                    <span className="px px--soft"></span>

                    <span className="px px--accent"></span>
                    <span className="px px--accent"></span>
                    <span className="px px--accent"></span>
                    <span className="px px--accent"></span>
                    <span className="px px--accent"></span>

                    <span className="px"></span>
                    <span className="px px--accent"></span>
                    <span className="px px--accent"></span>
                    <span className="px px--accent"></span>
                    <span className="px"></span>

                    <span className="px"></span>
                    <span className="px px--muted"></span>
                    <span className="px px--accent"></span>
                    <span className="px px--muted"></span>
                    <span className="px"></span>
                </div>
            </div>
        </div>
    )
}

export default PixelGrid;