import { Globe2, Pause, Play } from "lucide-react";
import { copy, type Language } from "../data/translations";
import { totalProjects } from "../data/projects";

export function Header({ language, paused, onLanguage, onToggle }: {
  language: Language; paused: boolean; onLanguage: (language: Language) => void; onToggle: () => void;
}) {
  const t = copy[language];
  return <header className="site-header wrap">
    <a className="brand" href="#top" aria-label={t.backToTop}>
      <img src="/assets/icc-logo.png" alt="ICC" width="48" height="48"/>
      <span className="brand-lockup"><strong>ICC</strong><small>{t.brand}</small></span>
    </a>
    <div className="header-actions">
      <span className="header-status"><span aria-hidden="true"/>{totalProjects} {t.projects}</span>
      <button className="control motion-toggle" type="button" onClick={onToggle}
        aria-pressed={paused} title={paused ? t.playMotion : t.pauseMotion} aria-label={paused ? t.playMotion : t.pauseMotion}>
        {paused ? <Play size={16}/> : <Pause size={16}/>}<span>{paused ? t.play : t.pause}</span>
      </button>
      <button className="control language-toggle" type="button" onClick={() => onLanguage(language === "en" ? "ar" : "en")}
        aria-label={t.switchLanguage} title={t.switchLanguage}>
        <Globe2 size={16}/><span>{language === "en" ? "العربية" : "EN"}</span>
      </button>
    </div>
  </header>;
}
