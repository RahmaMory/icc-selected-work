import { ArrowUpRight, Globe2, Phone, Pause, Play } from "lucide-react";
import { copy, type Language } from "../data/translations";
import { ProjectSelector } from "./ProjectSelector";
import { AnalyticsPreferences } from "./AnalyticsPreferences";
import { trackPortfolioEvent } from "../analytics";
export function Contact({language, paused, systemReduced, onToggle}: {language: Language; paused: boolean; systemReduced: boolean; onToggle: () => void}) {
  const t = copy[language];
  return <>
    <section className="contact-band wrap" id="start-project" aria-labelledby="start-project-title">
      <div className="contact-intro">
        <h2 id="start-project-title">{t.contact}</h2>
        <p>{t.contactText}</p>
        <a className="control contact-phone" href="tel:+201034250425" onClick={() => trackPortfolioEvent("phone_click", { language, placement: "contact" })}><Phone size={17}/><span dir="ltr">+20 10 34250425</span></a>
      </div>
      <ProjectSelector language={language} paused={paused}/>
    </section>
    <footer className="site-footer wrap">
      <span>© {new Date().getFullYear()} ICC — IO Code Company</span>
      <div className="footer-actions">
        <AnalyticsPreferences language={language}/>
        <button className="footer-motion" type="button" onClick={onToggle}
          disabled={systemReduced} aria-pressed={paused}
          title={systemReduced ? t.systemReduced : paused ? t.playMotion : t.pauseMotion}
          aria-label={systemReduced ? t.systemReduced : paused ? t.playMotion : t.pauseMotion}>
          {paused ? <Play size={15}/> : <Pause size={15}/>}
          <span>{systemReduced ? t.systemReduced : paused ? t.playMotion : t.pauseMotion}</span>
        </button>
        <a href="https://www.icc-collab.com/" target="_blank" rel="noopener noreferrer"><Globe2 size={16}/>{t.company}<ArrowUpRight size={14}/></a>
      </div>
    </footer>
  </>;
}
