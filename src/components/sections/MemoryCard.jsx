import Button from "../ui/Button";
import Skeleton from "../ui/Skeleton";
import { translations } from "../../i18n/translations";
import "./MemoryCard.css";

function MemoryCard({ title, type, text, date, loading = false, language }) {
  const t = translations[language];
  return (
    <article
      className={`memory-card ${loading ? "" : "memory-card--loaded"}`}
      aria-hidden={loading || undefined}
    >
      <header className="memory-card__top">
        <Skeleton loading={loading} className="memory-card__title-wrap">
          <h3>{title}</h3>
        </Skeleton>
        <Skeleton loading={loading} className="memory-card__type-wrap">
          <span className="memory-card__type">{type}</span>
        </Skeleton>
      </header>
      <Skeleton loading={loading} className="memory-card__text-wrap">
        <p className="memory-card__text">{text}</p>
      </Skeleton>
      <footer className="memory-card__bottom">
        <Skeleton loading={loading} className="memory-card__date-wrap">
          <time className="memory-card__date">{date}</time>
        </Skeleton>
        <Skeleton loading={loading} className="memory-card__edit-wrap">
          <Button>{t.common.edit}</Button>
        </Skeleton>
      </footer>
    </article>
  );
}

export default MemoryCard;
