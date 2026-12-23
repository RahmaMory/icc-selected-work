import { ArrowUpRight, Globe2, MessageCircle, Phone } from "lucide-react";
import { copy, type Language } from "../data/translations";
export function Contact({language}: {language: Language}) {
  const t = copy[language];
  return <>
    <section className="contact-band wrap">
      <div><h2>{t.contact}</h2><p>{t.contactText}</p></div>
      <div className="contact-actions">
        <a className="contact-primary" href="https://wa.me/201034250425" target="_blank" rel="noopener noreferrer">
          <MessageCircle size={19}/>{t.whatsapp}<ArrowUpRight size={18}/>
        </a>
        <a className="control contact-phone" href="tel:+201034250425"><Phone size={17}/><span dir="ltr">+20 10 34250425</span></a>
      </div>
    </section>
    <footer className="site-footer wrap">
      <span>© {new Date().getFullYear()} ICC — IO Code Company</span>
      <a href="https://www.icc-collab.com/" target="_blank" rel="noopener noreferrer"><Globe2 size={16}/>{t.company}<ArrowUpRight size={14}/></a>
    </footer>
  </>;
}
