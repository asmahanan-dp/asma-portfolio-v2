import { credits, profile } from "../../data/portfolio-content";
import "../../styles/realm/credits.css";

export default function RealmCredits() {
  return (
    <footer className="realm-credits" id="credits" aria-labelledby="realm-credits-title">
      <div className="realm-credits__inner">
        <p className="realm-kicker">SCENE 07 / CLOSING CREDITS</p>
        <h2 className="realm-credits__name" id="realm-credits-title">{profile.name}</h2>
        <dl className="realm-credits__list">
          <div><dt className="realm-mono">ROLE</dt><dd>{profile.role}</dd></div>
          <div><dt className="realm-mono">LOCATION</dt><dd>{profile.location}</dd></div>
          <div><dt className="realm-mono">STUDY</dt><dd>{profile.education}</dd></div>
          <div><dt className="realm-mono">BUILT WITH</dt><dd>{credits.stack}</dd></div>
        </dl>
        <p className="realm-credits__closing">{credits.closing}</p>
        <div className="realm-credits__foot">
          <span className="realm-mono">© {new Date().getFullYear()} ASMA HANAN · {credits.note}</span>
          <a className="realm-link" href="#home" data-scroll-top>BACK TO THE OPENING ↑</a>
        </div>
      </div>
    </footer>
  );
}
