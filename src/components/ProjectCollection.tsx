import { useEffect, useRef, useState, type CSSProperties } from "react";
import { ArrowUpRight, Check, Link2, X } from "lucide-react";
import type { Category } from "../data/projects";
import { categoryText, copy, projectText, selectedProjectsLabel, type Language } from "../data/translations";
import { ProjectLogo } from "./ProjectLogo";
import { WhatsAppCTA } from "./MotionLink";
import { trackPortfolioEvent } from "../analytics";

export function ProjectCollection({ category, language, paused, origin, onClose }: {
  category: Category; language: Language; paused: boolean; origin: DOMRect | null; onClose: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [shareStatus, setShareStatus] = useState<"idle" | "copied" | "fallback">("idle");
  const t = copy[language];
  const item = categoryText(category, language);
  const shareURL = new URL("https://icc-selected-work.vercel.app/");
  shareURL.searchParams.set("collection", category.id);
  if (language === "ar") shareURL.searchParams.set("lang", language);
  const [toast, setToast] = useState(false);
  const toastTimer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(toastTimer.current), []);
  const expandStyle = origin ? {
    "--origin-top": `${Math.max(0, origin.top)}px`,
    "--origin-right": `${Math.max(0, window.innerWidth - origin.right)}px`,
    "--origin-bottom": `${Math.max(0, window.innerHeight - origin.bottom)}px`,
    "--origin-left": `${Math.max(0, origin.left)}px`,
  } as CSSProperties : undefined;
  useEffect(() => {
    const element = dialog.current;
    const before = document.body.style.overflow;
    element?.showModal();
    document.body.style.overflow = "hidden";
    return () => { element?.close(); document.body.style.overflow = before; };
  }, []);
  const share = async () => {
    try {
      await navigator.clipboard.writeText(shareURL.href);
      setShareStatus("copied");
      trackPortfolioEvent("collection_share", { language, industry: category.id });
      setToast(true);
      window.clearTimeout(toastTimer.current);
      toastTimer.current = window.setTimeout(() => setToast(false), 2200);
    } catch {
      setShareStatus("fallback");
    }
  };
  return <dialog className="collection-dialog" data-expand={origin && !paused ? "true" : undefined} style={expandStyle} ref={dialog} aria-labelledby="collection-title"
    onCancel={event => { event.preventDefault(); onClose(); }}>
    <div className="collection-panel">
      <header className="collection-header">
        <div className="collection-heading">
          <span className="eyebrow">{item.eyebrow}</span>
          <h2 id="collection-title">{item.label}</h2>
          <p>{selectedProjectsLabel(category.projects.length, language)}</p>
        </div>
        <div className="collection-controls">
          <button className="control share-button" onClick={share} type="button" title={shareStatus === "copied" ? t.copied : t.share} aria-label={shareStatus === "copied" ? t.copied : t.share}>
            {shareStatus === "copied" ? <Check className="copy-check" size={17}/> : <Link2 size={17}/>}
            <span aria-live="polite">{shareStatus === "copied" ? t.copied : t.share}</span>
          </button>
          <button className="control close-button" type="button" onClick={onClose} aria-label={t.close} title={t.close}>
            <X size={22}/><span>{t.close}</span>
          </button>
        </div>
      </header>
      {shareStatus === "fallback" && <label className="share-fallback">{t.copyFallback}
        <input dir="ltr" readOnly value={shareURL.href} onFocus={event=>event.currentTarget.select()}/>
      </label>}
      <p className="collection-instruction">{t.choose}</p>
      <div className="project-grid" data-count={category.projects.length}>
        {category.projects.map(project => {
          const details = projectText(project, language);
          return <a className="project-card" data-project={project.id} key={project.id} href={project.url} target="_blank"
            rel="noopener noreferrer" aria-label={`${details.name} — ${t.openProject}`}
            onClick={() => trackPortfolioEvent("project_open", { language, industry: category.id, project_id: project.id })}>
            <div className="project-visual"><ProjectLogo project={project}/></div>
            <div className="project-info">
              <div><h3 dir="auto">{details.name}</h3><p>{details.descriptor}</p></div>
              <ArrowUpRight size={21} className="project-arrow" aria-hidden="true"/>
            </div>
            <span className="project-visit">{t.visit}</span>
          </a>;
        })}
      </div>
      <section className="collection-contact">
        <div><h3>{t.similarTitle}</h3><p>{t.similarText}</p></div>
        <WhatsAppCTA language={language} paused={paused} sector={item.label} sectorId={category.id} placement="collection"/>
      </section>
    </div>
    <div className="collection-mobile-dock"><WhatsAppCTA language={language} paused={paused} sector={item.label} sectorId={category.id} placement="collection_mobile"/></div>
    {toast && <div className="copy-toast" role="status"><Check size={18}/>{t.copied}</div>}
  </dialog>;
}
