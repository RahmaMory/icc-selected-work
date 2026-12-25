import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { categories, totalProjects } from "./data/projects";
import { copy } from "./data/translations";
import { useMotionPreference } from "./hooks/useMotionPreference";
import { usePortfolioLocation } from "./hooks/usePortfolioLocation";
import { Header } from "./components/Header";
import { CategoryCard } from "./components/CategoryCard";
import { ProjectCollection } from "./components/ProjectCollection";
import { Contact } from "./components/Contact";
import { MagnetGrid } from "./components/MagnetGrid";
import { MotionLink } from "./components/MotionLink";
import { StickyContact } from "./components/StickyContact";
import { trackPortfolioScreen, trackPortfolioEvent } from "./analytics";

export default function App() {
  const { language, category, setLanguage, open, close } = usePortfolioLocation();
  const { paused, hidden, toggle, systemReduced } = useMotionPreference();
  const [introActive, setIntroActive] = useState(!paused);
  const [origin, setOrigin] = useState<DOMRect | null>(null);
  const trigger = useRef<HTMLButtonElement | null>(null);
  const hadCollection = useRef(false);
  const t = copy[language];
  useLayoutEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
    document.title = language === "ar" ? "ICC — مختارات من أعمالنا" : "ICC — Selected Work";
    document.documentElement.classList.toggle("motion-paused", paused);
  }, [language, paused]);
  useEffect(() => { if (paused) setIntroActive(false); }, [paused]);
  useEffect(() => trackPortfolioScreen(category?.id, language), [category?.id, language]);
  useEffect(() => {
    if (!category && hadCollection.current) trigger.current?.focus({ preventScroll: true });
    hadCollection.current = Boolean(category);
  }, [category]);
  useEffect(() => {
    if (paused || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) if (entry.isIntersecting) {
        entry.target.classList.add("card-reveal");
        observer.unobserve(entry.target);
      }
    }, { threshold: .12 });
    document.querySelectorAll(".category-card:not(.card-reveal)").forEach(card => observer.observe(card));
    return () => observer.disconnect();
  }, [paused]);
  return <div className="site-shell" id="top">
    <Header language={language} onLanguage={setLanguage}/>
    <main>
      <section className="hero wrap">
        <MagnetGrid paused={paused || hidden}/>
        <div className="hero-content">
        <div className="hero-overline"><span>{t.overline}</span><span className="hero-company">ICC — IO CODE COMPANY</span></div>
        <h1 className={introActive ? "hero-intro" : undefined}
          onAnimationEnd={event => { if (event.animationName === "hero-outline-enter") setIntroActive(false); }}>
          <span className="hero-word-mask"><span className="hero-word">{t.selected}</span></span>{" "}<span className="hero-word-mask"><span className="hero-word outline-word">{t.work}</span></span>
        </h1>
        <div className="hero-bottom">
          <p>{t.intro}</p>
          <div className="hero-actions">
            <MotionLink className="primary-button" href="#collections" paused={paused}>{t.browse}<ArrowDown size={18}/></MotionLink>
            <a className="hero-project-link" href="#start-project" onClick={() => trackPortfolioEvent("start_project_click", { language, placement: "hero" })}>{t.startProject}<ArrowUpRight size={16}/></a>
          </div>
        </div>
        <div className="mobile-stats"><strong>{totalProjects}</strong> {t.projects} <span>·</span> <strong>{categories.length}</strong> {t.sectors}</div>
        </div>
      </section>
      <section className="collections wrap" id="collections" aria-labelledby="collections-title">
        <div className="section-heading"><h2 id="collections-title">{t.collections}</h2><p>{t.collectionIntro}</p></div>
        <div className="category-grid">
          {categories.map((item, index) => <CategoryCard key={item.id} category={item} index={index} language={language}
            paused={paused || hidden || !!category} onOpen={(selected, element) => { trigger.current = element; setOrigin(element.getBoundingClientRect()); open(selected.id); }}/>)}
        </div>
      </section>
      <Contact language={language} paused={paused} systemReduced={systemReduced} onToggle={toggle}/>
    </main>
    <StickyContact language={language} paused={paused} hidden={!!category}/>
    {category && <ProjectCollection key={category.id} category={category} language={language} paused={paused} origin={origin} onClose={() => { setOrigin(null); close(); }}/>}
  </div>;
}
