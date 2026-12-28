import Button from "../ui/Button";
import noUserIcon from "../../assets/no-user.svg";
import { translations } from "../../i18n/translations";
import "./MyCoupleSection.css";

function MyCoupleSection({ activeCouple, language }) {
  const t = translations[language];
  return (
    <div className="dashboard__section">
      <div className="dashboard__section-header">
        <div>
          <h2>{t.dashboard.myCouple}</h2>
          <p>{t.dashboard.myCoupleDescription}</p>
        </div>
        {activeCouple ? (
          <span className="dashboard__status-pill">
            <span className="dashboard__status-dot" aria-hidden="true"></span>
            {t.dashboard.connected}
          </span>
        ) : (
          <span className="dashboard__status-pill dashboard__status-pill--empty">
            <span className="dashboard__status-dot" aria-hidden="true"></span>
            {t.dashboard.notConnected}
          </span>
        )}
      </div>

      {activeCouple === false && (
        <section className="dashboard__couple dashboard__couple--empty" aria-label={t.dashboard.noCoupleConnected}>
          <div className="dashboard__couple-empty-visual" aria-hidden="true">
            <div className="dashboard__couple-avatar">
              <img src={noUserIcon} alt="" />
            </div>
            <span className="dashboard__couple-heart dashboard__couple-heart--empty">
              <i className="fa-regular fa-heart"></i>
            </span>
            <div className="dashboard__couple-avatar dashboard__couple-avatar--empty">
              <span>?</span>
            </div>
          </div>

          <div className="dashboard__couple-empty-copy">
            <p className="dashboard__couple-role">{t.dashboard.yourStoryStartsHere}</p>
            <h3>{t.dashboard.noCoupleYet}</h3>
            <p>{t.dashboard.invitePartnerDescription}</p>
          </div>

          <div className="dashboard__couple-empty-actions">
            <Button icon="fa-user-plus" disabled title={t.common.comingSoon}>
              {t.dashboard.invitePartner}
            </Button>
            <Button variant="secondary" icon="fa-key" disabled title={t.common.comingSoon}>
              {t.dashboard.enterInviteCode}
            </Button>
          </div>

          <p className="dashboard__couple-empty-note">
            {t.dashboard.invitationsComingSoon}
          </p>
        </section>
      )}

      {activeCouple && (
        <section className="dashboard__couple" aria-label={t.dashboard.connectedCouple}>
          <div className="dashboard__couple-profiles">
            <article className="dashboard__couple-profile">
              <div className="dashboard__couple-avatar">
                <img src={noUserIcon} alt="" />
              </div>
              <p className="dashboard__couple-role">{t.dashboard.you}</p>
              <h3>{t.dashboard.testUser1}</h3>
              <p className="dashboard__couple-username">@user1test</p>
            </article>

            <div className="dashboard__couple-connector" aria-hidden="true">
              <span className="dashboard__couple-heart">
                <i className="fa-solid fa-heart"></i>
              </span>
              <span>{t.dashboard.together}</span>
            </div>

            <article className="dashboard__couple-profile">
              <div className="dashboard__couple-avatar">
                <img src={noUserIcon} alt="" />
              </div>
              <p className="dashboard__couple-role">{t.dashboard.partner}</p>
              <h3>{t.dashboard.testUser2}</h3>
              <p className="dashboard__couple-username">@user2test</p>
            </article>
          </div>

          <div className="dashboard__couple-details">
            <div>
              <span>{t.dashboard.anniversary}</span>
              <strong>{t.dashboard.notSetYet}</strong>
            </div>
            <div>
              <span>{t.dashboard.sharedMemories}</span>
              <strong>0</strong>
            </div>
            <div>
              <span>{t.dashboard.albums}</span>
              <strong>0</strong>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}

export default MyCoupleSection;
