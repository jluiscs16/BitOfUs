import { useEffect, useState } from "react";
import MemoryCard from "../sections/MemoryCard";
import { translations } from "../../i18n/translations";
import "./MemoriesSection.css";

function MemoriesSection({ language }) {
  const t = translations[language];
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="dashboard__section">
      <div className="dashboard__section-header">
        <div>
          <h2>{t.dashboard.memories}</h2>
          <p>{t.dashboard.memoriesDescription}</p>
        </div>
      </div>
      <section className="dashboard__memories-grid">
        <MemoryCard
          language={language}
          loading={loading}
          title={t.dashboard.testHelloTitle}
          type={t.dashboard.testNoteType}
          text="Lorem ipsum dolor sit amet consectetur adipisicing elit. Enim nostrum quidem modi molestias excepturi atque nulla minima. Pariatur, esse at! Quasi deleniti ducimus voluptatibus assumenda cum doloremque dolores quidem odio."
          date={t.dashboard.testDateDec23}
        />
        <MemoryCard
          language={language}
          loading={loading}
          title={loading ? undefined : t.dashboard.testArrivedTitle}
          type={loading ? undefined : t.dashboard.testNoteType}
          text={loading ? undefined : t.dashboard.testArrivedText}
          date={loading ? undefined : t.dashboard.testDateDec24}
        />
        <MemoryCard
          language={language}
          loading={loading}
          title={t.dashboard.testTitle2}
          type={t.dashboard.testNoteType}
          text="Lorem ipsum dolor sit amet consectetur adipisicing elit. Enim nostrum quidem modi molestias excepturi atque nulla minima. Pariatur, esse at! Quasi deleniti ducimus voluptatibus assumenda cum doloremque dolores quidem odio."
          date={t.dashboard.testDateAug16}
        />
        <MemoryCard
          language={language}
          loading={loading}
          title={t.dashboard.testTitle2}
          type={t.dashboard.testNoteType}
          text="Lorem ipsum dolor sit amet consectetur adipisicing elit. Enim nostrum quidem modi molestias excepturi atque nulla minima. Pariatur, esse at! Quasi deleniti ducimus voluptatibus assumenda cum doloremque dolores quidem odio."
          date={t.dashboard.testDateAug16}
        />
      </section>
    </div>
  );
}

export default MemoriesSection;
