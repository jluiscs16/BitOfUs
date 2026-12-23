import "./FeatureCard.css"

function FeatureCard({step, icon, title, text}) {
    return (
        <>
            <article className="feature-card">
                <div className="feature-card__top">
                    <span className="feature-card__step">{step}</span>
                    <i className={`fa-solid ${icon} feature-card__icon`} aria-hidden="true"></i>
                </div>
                <h3 className="feature-card__title">{title}</h3>
                <p className="feature-card__text">{text}</p>
            </article>
        </>
    )
}

export default FeatureCard;