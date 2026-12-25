import { useEffect, useState } from "react";
import { WhatsAppCTA } from "./MotionLink";
import type { Language } from "../data/translations";

export function StickyContact({ language, paused, hidden }: { language: Language; paused: boolean; hidden: boolean }) {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const hero = document.querySelector(".hero");
    const contact = document.querySelector(".contact-band");
    if (!hero || !contact) return;
    let frame = 0;
    let previous: boolean | undefined;
    const sync = () => {
      frame = 0;
      const visible = window.scrollY > Math.max(140, hero.clientHeight * .36)
        && contact.getBoundingClientRect().top > window.innerHeight - 72;
      if (visible !== previous) { previous = visible; setShow(visible); }
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(sync); };
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule); sync();
    return () => { cancelAnimationFrame(frame); window.removeEventListener("scroll", schedule); window.removeEventListener("resize", schedule); };
  }, []);
  const visible = show && !hidden;
  return <div className={`mobile-contact-dock ${visible ? "is-visible" : ""}`} inert={!visible} aria-hidden={!visible}>
    <WhatsAppCTA language={language} paused={paused} placement="mobile_dock"/>
  </div>;
}
