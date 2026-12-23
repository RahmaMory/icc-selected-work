import { ArrowUpRight } from "lucide-react";
import type { Category } from "../data/projects";
import { categoryText, copy, type Language } from "../data/translations";
import { LogoCarousel } from "./LogoCarousel";

export function CategoryCard({ category, index, language, paused, onOpen }: {
  category: Category; index: number; language: Language; paused: boolean;
  onOpen: (category: Category, trigger: HTMLButtonElement) => void;
}) {
  const item = categoryText(category, language);
  const t = copy[language];
  return <button type="button" className="category-card"
    aria-haspopup="dialog" onClick={event => onOpen(category, event.currentTarget)}
    aria-label={`${item.label} — ${category.projects.length} ${t.project}`}>
    <span className="category-top">
      <span className="category-eyebrow">{item.eyebrow}</span>
      <span className="category-count">{category.projects.length} {t.project}</span>
    </span>
    <LogoCarousel category={category} index={index} paused={paused}/>
    <span className="category-bottom">
      <span className="category-title">{item.label}</span>
      <span className="category-arrow" aria-hidden="true"><ArrowUpRight size={20}/></span>
    </span>
    <span className="category-action">{t.explore}</span>
  </button>;
}
