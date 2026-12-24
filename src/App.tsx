import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { ArrowDown } from "lucide-react";
import { categories, totalProjects } from "./data/projects";
import { copy } from "./data/translations";
import { useMotionPreference } from "./hooks/useMotionPreference";
import { usePortfolioLocation } from "./hooks/usePortfolioLocation";
import { Header } from "./components/Header";
import { CategoryCard } from "./components/CategoryCard";
import { ProjectCollection } from "./components/ProjectCollection";
import { Contact } from "./components/Contact";

export default function App() {
  const { language, category, setLanguage, open, close } = usePortfolioLocation();
  const { paused, hidden, toggle, systemReduced } = useMotionPreference();
  const [introActive, setIntroActive] = useState(!paused);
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
  useEffect(() => {
    if (!category && hadCollection.current) trigger.current?.focus({ preventScroll: true });
    hadCollection.current = Boolean(category);
  }, [category]);
  return <div className="site-shell" id="top">
    <Header language={language} onLanguage={setLanguage}/>
    <main>
      <section className="hero wrap">
        <div className="hero-overline"><span>{t.overline}</span><span className="hero-company">ICC — IO CODE COMPANY</span></div>
        <h1 className={introActive ? "hero-intro" : undefined}
          onAnimationEnd={event => { if (event.animationName === "hero-outline-enter") setIntroActive(false); }}>
          <span>{t.selected}</span>{" "}<span className="outline-word">{t.work}</span>
        </h1>
        <div className="hero-bottom">
          <p>{t.intro}</p>
          <a className="primary-button" href="#collections">{t.browse}<ArrowDown size={18}/></a>
        </div>
        <div className="mobile-stats"><strong>{totalProjects}</strong> {t.projects} <span>·</span> <strong>{categories.length}</strong> {t.sectors}</div>
      </section>
      <section className="collections wrap" id="collections" aria-labelledby="collections-title">
        <div className="section-heading"><h2 id="collections-title">{t.collections}</h2><p>{t.collectionIntro}</p></div>
        <div className="category-grid">
          {categories.map((item, index) => <CategoryCard key={item.id} category={item} index={index} language={language}
            paused={paused || hidden || !!category} onOpen={(selected, element) => { trigger.current = element; open(selected.id); }}/>)}
        </div>
      </section>
      <Contact language={language} paused={paused} systemReduced={systemReduced} onToggle={toggle}/>
    </main>
    {category && <ProjectCollection key={category.id} category={category} language={language} onClose={close}/>}
  </div>;
}
