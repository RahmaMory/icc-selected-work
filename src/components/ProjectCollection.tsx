import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Check, Link2, X } from "lucide-react";
import type { Category } from "../data/projects";
import { categoryText, copy, projectText, selectedProjectsLabel, type Language } from "../data/translations";
import { ProjectLogo } from "./ProjectLogo";

export function ProjectCollection({ category, language, onClose }: {
  category: Category; language: Language; onClose: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [shareStatus, setShareStatus] = useState<"idle" | "copied" | "fallback">("idle");
  const t = copy[language];
  const item = categoryText(category, language);
  const shareURL = new URL(window.location.href);
  shareURL.hash = "";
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
    } catch {
      setShareStatus("fallback");
    }
  };
  return <dialog className="collection-dialog" ref={dialog} aria-labelledby="collection-title"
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
            {shareStatus === "copied" ? <Check size={17}/> : <Link2 size={17}/>}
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
          return <a className="project-card" key={project.id} href={project.url} target="_blank"
            rel="noopener noreferrer" aria-label={`${details.name} — ${t.openProject}`}>
            <div className="project-visual"><ProjectLogo project={project}/></div>
            <div className="project-info">
              <div><h3 dir="auto">{details.name}</h3><p>{details.descriptor}</p></div>
              <ArrowUpRight size={21} className="project-arrow" aria-hidden="true"/>
            </div>
            <span className="project-visit">{t.visit}</span>
          </a>;
        })}
      </div>
    </div>
  </dialog>;
}
