import { Globe2 } from "lucide-react";
import { copy, selectedProjectsLabel, type Language } from "../data/translations";

import { totalProjects } from "../data/projects";

export function Header({ language, onLanguage }: {
  language: Language; onLanguage: (language: Language) => void;
}) {
  const t = copy[language];
  return <header className="site-header wrap">
    <a className="brand" href="#top" aria-label={t.backToTop}>
      <img src="/assets/icc-logo.png" alt="ICC" width="55" height="55"/>
      <span className="brand-lockup"><strong>ICC</strong><small>{t.brand}</small></span>
    </a>
    <div className="header-actions">
      <span className="header-status"><span aria-hidden="true"/>{selectedProjectsLabel(totalProjects, language)}</span>
      <button className="control language-toggle" type="button" onClick={() => onLanguage(language === "en" ? "ar" : "en")}
        aria-label={t.switchLanguage} title={t.switchLanguage}>
        <Globe2 size={16}/><span>{language === "en" ? "العربية" : "EN"}</span>
      </button>
    </div>
  </header>;
}
