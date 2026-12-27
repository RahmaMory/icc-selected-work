import { ArrowUpRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { Category } from "../data/projects";
import { categoryText, copy, type Language } from "../data/translations";
import { LogoCarousel } from "./LogoCarousel";

export function CategoryCard({ category, index, language, paused, onOpen }: {
  category: Category; index: number; language: Language; paused: boolean;
  onOpen: (category: Category, trigger: HTMLButtonElement) => void;
}) {
  const item = categoryText(category, language);
  const t = copy[language];
  const [ripple, setRipple] = useState<{x: number; y: number} | null>(null);
  const opening = useRef(false);
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  useEffect(() => {
    if (paused) setRipple(null);
  }, [paused]);
  return <button type="button" className="category-card" data-category={category.id} style={{ animationDelay: `${(index % 3) * 70}ms` }}
    aria-haspopup="dialog"
    onPointerMove={event => {
      if (paused || event.pointerType !== "mouse") return;
      const r = event.currentTarget.getBoundingClientRect();
      event.currentTarget.style.setProperty("--glow-x", `${event.clientX - r.left}px`);
      event.currentTarget.style.setProperty("--glow-y", `${event.clientY - r.top}px`);
    }}
    onClick={event => {
      if (opening.current) return;
      const element = event.currentTarget;
      if (paused || event.detail === 0) { onOpen(category, element); return; }
      const r = element.getBoundingClientRect();
      opening.current = true;
      setRipple({ x: event.clientX - r.left, y: event.clientY - r.top });
      timer.current = window.setTimeout(() => {
        opening.current = false;
        setRipple(null);
        onOpen(category, element);
      }, 135);
    }}
    aria-label={`${item.label} — ${t.explore}`}>
    {ripple && <span className="card-touch-ripple" style={{ left: ripple.x, top: ripple.y }} aria-hidden="true"/>}
    <span className="category-top">
      <span className="category-eyebrow">{item.eyebrow}</span>
    </span>
    <LogoCarousel category={category} index={index} paused={paused}/>
    <span className="category-bottom">
      <span className="category-title">{item.label}</span>
      <span className="category-arrow" aria-hidden="true"><ArrowUpRight size={20}/></span>
    </span>
    <span className="category-action">{t.explore}</span>
  </button>;
}
