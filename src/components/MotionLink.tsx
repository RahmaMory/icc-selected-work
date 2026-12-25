import { useRef, type ComponentProps, type PointerEvent } from "react";
import { ArrowUpRight, Send } from "lucide-react";
import { copy, type Language } from "../data/translations";
import { trackPortfolioEvent } from "../analytics";

type MotionLinkProps = ComponentProps<"a"> & { paused?: boolean; send?: boolean };
export function MotionLink({ paused = false, send = false, className = "", children, onClick, ...props }: MotionLinkProps) {
  const link = useRef<HTMLAnchorElement>(null);
  const reset = () => {
    link.current?.style.setProperty("--magnet-x", "0px");
    link.current?.style.setProperty("--magnet-y", "0px");
  };
  const move = (event: PointerEvent<HTMLAnchorElement>) => {
    if (paused || event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--magnet-x", `${Math.max(-7, Math.min(7, (event.clientX - rect.left - rect.width / 2) * .13))}px`);
    event.currentTarget.style.setProperty("--magnet-y", `${Math.max(-5, Math.min(5, (event.clientY - rect.top - rect.height / 2) * .19))}px`);
  };
  return <a {...props} ref={link} className={`${className} magnetic-link`} onPointerMove={move} onPointerLeave={reset}
    onBlur={reset} onClick={event => {
      reset();
      if (send && !paused) {
        const icon = event.currentTarget.querySelector(".send-motion");
        icon?.animate([{ transform: "translate(0,0)", opacity: 1 }, { transform: "translate(8px,-8px)", opacity: 0, offset: .55 }, { transform: "translate(-5px,5px)", opacity: 0, offset: .56 }, { transform: "translate(0,0)", opacity: 1 }], { duration: 360, easing: "ease-out" });
      }
      onClick?.(event);
    }}>{children}</a>;
}

export function WhatsAppCTA({ language, paused, sector, className = "", messageOverride, label, sectorId, projectType = "unspecified", placement }: { language: Language; paused: boolean; sector?: string; className?: string; messageOverride?: string; label?: string; sectorId?: string; projectType?: "website" | "app" | "store" | "system" | "other" | "unspecified"; placement: "selector" | "mobile_dock" | "collection" | "collection_mobile" }) {
  const t = copy[language];
  const message = sector
    ? (language === "ar" ? `مرحبًا فريق ICC، اطلعت على أعمالكم في قطاع ${sector} وأرغب في مناقشة مشروع رقمي مشابه لنشاطي. هل يمكننا ترتيب موعد لمناقشة التفاصيل؟` : `Hello ICC team, I've explored your ${sector} collection and would like to discuss a similar digital project for my business. Could we arrange a consultation?`)
    : t.whatsappMessage;
  return <MotionLink paused={paused} send className={`contact-primary ${className}`}
    href={`https://wa.me/201034250425?text=${encodeURIComponent(messageOverride ?? message)}`} target="_blank" rel="noopener noreferrer"
    onClick={() => trackPortfolioEvent("whatsapp_click", { language, industry: sectorId, project_type: projectType, placement })}>
    <Send className="send-motion" size={19} aria-hidden="true"/>{label ?? (sector ? t.similarProject : t.discussProject)}<ArrowUpRight size={17} aria-hidden="true"/>
  </MotionLink>;
}
