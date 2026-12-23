import { ArrowUpRight, Globe2, MessageCircle, Phone, Pause, Play } from "lucide-react";
import { copy, type Language } from "../data/translations";
export function Contact({language, paused, systemReduced, onToggle}: {language: Language; paused: boolean; systemReduced: boolean; onToggle: () => void}) {
  const t = copy[language];
  return <>
    <section className="contact-band wrap">
      <div><h2>{t.contact}</h2><p>{t.contactText}</p></div>
      <div className="contact-actions">
        <a className="contact-primary" href={`https://wa.me/201034250425?text=${encodeURIComponent(t.whatsappMessage)}`} target="_blank" rel="noopener noreferrer">
          <MessageCircle size={19}/>{t.whatsapp}<ArrowUpRight size={18}/>
        </a>
        <a className="control contact-phone" href="tel:+201034250425"><Phone size={17}/><span dir="ltr">+20 10 34250425</span></a>
      </div>
    </section>
    <footer className="site-footer wrap">
      <span>© {new Date().getFullYear()} ICC — IO Code Company</span>
      <div className="footer-actions">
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
