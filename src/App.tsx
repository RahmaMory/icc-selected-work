import {
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type MouseEvent as ReactMouseEvent,
} from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ExternalLink,
  Globe2,
  MessageCircle,
  Pause,
  Phone,
  Play,
  Plus,
  X,
} from "lucide-react";

type Project = {
  id: string;
  name: string;
  url: string;
  image: string;
  descriptor: string;
  initials: string;
};

type Category = {
  id: string;
  label: string;
  eyebrow: string;
  accent: string;
  projects: Project[];
};

type Origin = { x: number; y: number };

const categories: Category[] = [
  {
    id: "food-hospitality",
    label: "Food & Hospitality",
    eyebrow: "Restaurants · Cafés · Catering",
    accent: "#ff6a3d",
    projects: [
      { id: "la-rotunda", name: "La Rotunda", url: "https://la-rotunda.vercel.app/ar", image: "/assets/la-rotunda.webp", descriptor: "Restaurant platform", initials: "LR" },
      { id: "bunzzz", name: "BUNZZZ", url: "https://bunzzz-five.vercel.app/", image: "/assets/bunzzz.jpg", descriptor: "Ordering experience", initials: "BZ" },
      { id: "taiba", name: "Taiba Restaurant", url: "https://taiba-azure-five.vercel.app/", image: "/assets/taiba.webp", descriptor: "Digital menu & cart", initials: "TR" },
      { id: "set-el-sham", name: "Set El Sham", url: "https://set-el-sham.vercel.app/", image: "/assets/set-el-sham.webp", descriptor: "Restaurant ordering", initials: "SS" },
      { id: "qasr-el-salam", name: "Qasr El Salam", url: "https://fatmahadad.github.io/resr/", image: "/assets/qasr-el-salam.webp", descriptor: "Interactive menu", initials: "QS" },
      { id: "qahwa-x", name: "Qahwa X", url: "https://www.qahwa-x.com/", image: "/assets/qahwa-x.svg", descriptor: "Coffee brand experience", initials: "QX" },
      { id: "sabry-afandi", name: "Sabry Afandi", url: "https://icc-dragos-presentation.vercel.app/sabry-afandi/index.html", image: "/assets/sabry-afandi.webp", descriptor: "Restaurant landing page", initials: "SA" },
      { id: "caterserv", name: "CaterServ", url: "https://rahmamory.github.io/catrserv-restaurant-website/", image: "/assets/caterserv.webp", descriptor: "Catering website", initials: "CS" },
    ],
  },
  {
    id: "retail-commerce",
    label: "Retail & Commerce",
    eyebrow: "Shopping · Grocery · Sweets",
    accent: "#c8ff58",
    projects: [
      { id: "ali-baba", name: "Ali Baba Pastry", url: "https://3libaba-desserts.com/", image: "/assets/ali-baba.webp", descriptor: "Bilingual sweets store", initials: "AB" },
      { id: "cova-mart", name: "COVA Mart", url: "https://cova-mart.vercel.app/", image: "/assets/cova-mart.png", descriptor: "Grocery storefront", initials: "CM" },
    ],
  },
  {
    id: "education",
    label: "Learning & Education",
    eyebrow: "Academies · Courses · EdTech",
    accent: "#b27dff",
    projects: [
      { id: "fiqh", name: "Fiqh El 3alaqat", url: "https://fiqh-el-3alaqat.vercel.app/", image: "/assets/fiqh-el-alaqat.svg", descriptor: "Arabic learning platform", initials: "F3" },
      { id: "ghayah", name: "Ghayah Academy", url: "https://ghayahacademy.com/", image: "/assets/ghayah.webp", descriptor: "Training academy", initials: "GA" },
      { id: "ica", name: "ICA Academy", url: "https://www.academic-ica.com/", image: "/assets/ica-academy.webp", descriptor: "Technology academy", initials: "ICA" },
    ],
  },
  {
    id: "architecture-build",
    label: "Architecture & Creative",
    eyebrow: "Architecture · Materials · Media",
    accent: "#f2c66d",
    projects: [
      { id: "two-concepts", name: "2Concepts Architecture", url: "https://two-concepts-architecture.vercel.app/", image: "/assets/two-concepts.webp", descriptor: "Architecture portfolio", initials: "2C" },
      { id: "doors", name: "DOORS", url: "https://doors-hospitality-design.vercel.app/", image: "/assets/doors.webp", descriptor: "Hospitality design", initials: "DR" },
      { id: "new-concrete", name: "New Concrete", url: "https://new-concrete-premium-demo.vercel.app/", image: "/assets/new-concrete.svg", descriptor: "Premium concrete systems", initials: "NC" },
      { id: "a-plus-aura", name: "A Plus Aura", url: "https://aplusaura.com/", image: "/assets/a-plus-aura.webp", descriptor: "Media production company", initials: "A+" },
    ],
  },
  {
    id: "business-systems",
    label: "Real Estate & Platforms",
    eyebrow: "Property · CRM",
    accent: "#3bd8ff",
    projects: [
      { id: "remax", name: "RE/MAX In Town", url: "https://re-max-in-town.vercel.app/", image: "/assets/remax.webp", descriptor: "Property & team platform", initials: "RX" },
      { id: "real-estate-crm", name: "Real Estate CRM", url: "https://icc-real-estate-crm.vercel.app/", image: "/assets/real-estate-crm.webp", descriptor: "Sales workspace", initials: "CRM" },
    ],
  },
  {
    id: "games-interactive",
    label: "Games & Interactive",
    eyebrow: "Multiplayer · Card Games",
    accent: "#ff4fa3",
    projects: [
      { id: "ludo", name: "Ludo 3D Multiplayer", url: "https://gp-9vrs.onrender.com/", image: "/assets/ludo-3d.svg", descriptor: "Real-time 3D game", initials: "L3" },
      { id: "shafra", name: "Shafra 15", url: "https://code15-six.vercel.app/", image: "/assets/shafra-15.svg", descriptor: "Arabic online card game", initials: "15" },
    ],
  },
];

const totalProjects = categories.reduce((sum, category) => sum + category.projects.length, 0);

function ProjectImage({ project, decorative = false }: { project: Project; decorative?: boolean }) {
  const [failed, setFailed] = useState(false);

  return (
    <span className="project-image-shell">
      {!failed ? (
        <img
          src={project.image}
          alt={decorative ? "" : `${project.name} logo`}
          loading={decorative ? "eager" : "lazy"}
          decoding="async"
          onError={() => setFailed(true)}
        />
      ) : (
        <span className="project-fallback" aria-hidden={decorative}>
          {project.initials}
        </span>
      )}
    </span>
  );
}

function LogoMarquee({ category, paused, reverse }: { category: Category; paused: boolean; reverse: boolean }) {
  const repeated = useMemo(() => {
    const minimum = 6;
    const result: Project[] = [];
    while (result.length < minimum) result.push(...category.projects);
    return result.slice(0, Math.max(minimum, category.projects.length));
  }, [category.projects]);

  return (
    <div className="marquee" aria-hidden="true">
      <div
        className={`marquee-track${paused ? " is-paused" : ""}${reverse ? " is-reverse" : ""}`}
        style={{ "--marquee-duration": `${Math.max(18, repeated.length * 4.2)}s` } as CSSProperties}
      >
        {[0, 1].map((group) => (
          <div className="marquee-group" key={group}>
            {repeated.map((project, index) => (
              <span className="marquee-logo" key={`${group}-${project.id}-${index}`}>
                <ProjectImage project={project} decorative />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

function CategoryCard({
  category,
  index,
  paused,
  onOpen,
}: {
  category: Category;
  index: number;
  paused: boolean;
  onOpen: (category: Category, element: HTMLButtonElement) => void;
}) {
  return (
    <motion.button
      type="button"
      className="category-card"
      style={{ "--accent": category.accent } as CSSProperties}
      initial={{ opacity: 0, y: 34 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.75, delay: Math.min(index * 0.07, 0.3), ease: [0.22, 1, 0.36, 1] }}
      onClick={(event) => onOpen(category, event.currentTarget)}
      aria-haspopup="dialog"
      aria-controls="project-collection"
      aria-label={`Open ${category.label}, ${category.projects.length} projects`}
    >
      <span className="card-glow" aria-hidden="true" />
      <span className="category-card-top">
        <span className="category-index">0{index + 1}</span>
        <span className="category-count">{String(category.projects.length).padStart(2, "0")} projects</span>
      </span>
      <span className="category-copy">
        <span className="category-eyebrow">{category.eyebrow}</span>
        <span className="category-title">{category.label}</span>
      </span>
      <LogoMarquee category={category} paused={paused} reverse={index % 2 === 1} />
      <span className="category-card-bottom">
        <span>Explore collection</span>
        <span className="plus-icon"><Plus size={18} strokeWidth={1.8} /></span>
      </span>
    </motion.button>
  );
}

function FlyingProjectCard({
  project,
  origin,
  index,
  reducedMotion,
}: {
  project: Project;
  origin: Origin;
  index: number;
  reducedMotion: boolean;
}) {
  const ref = useRef<HTMLAnchorElement>(null);
  const [flight, setFlight] = useState<{ x: number; y: number; rotate: number } | null>(null);

  useLayoutEffect(() => {
    if (!ref.current || reducedMotion) return;
    const rect = ref.current.getBoundingClientRect();
    setFlight({
      x: origin.x - (rect.left + rect.width / 2),
      y: origin.y - (rect.top + rect.height / 2),
      rotate: (index % 2 === 0 ? -1 : 1) * Math.min(9, 3 + index * 1.2),
    });
  }, [index, origin, reducedMotion]);

  return (
    <motion.a
      ref={ref}
      className="project-card"
      href={project.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${project.name} — opens project website in a new tab`}
      initial={{ opacity: 0 }}
      animate={
        reducedMotion
          ? { opacity: 1 }
          : flight
            ? {
                opacity: [0, 1],
                x: [flight.x, 0],
                y: [flight.y, 0],
                scale: [0.25, 1],
                rotate: [flight.rotate, 0],
              }
            : { opacity: 0 }
      }
      transition={
        reducedMotion
          ? { duration: 0.1 }
          : {
              duration: 0.8,
              delay: index * 0.055,
              ease: [0.16, 1, 0.3, 1],
            }
      }
    >
      <span className="project-visual">
        <span className="project-visual-grid" aria-hidden="true" />
        <ProjectImage project={project} />
        <span className="project-open-icon" aria-hidden="true"><ExternalLink size={18} /></span>
      </span>
      <span className="project-info">
        <span>
          <span className="project-name">{project.name}</span>
          <span className="project-descriptor">{project.descriptor}</span>
        </span>
        <span className="project-visit">View live</span>
      </span>
    </motion.a>
  );
}

function ProjectCollection({
  category,
  origin,
  onClose,
  reducedMotion,
}: {
  category: Category;
  origin: Origin;
  onClose: () => void;
  reducedMotion: boolean;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (!dialog.open) dialog.showModal();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  return (
    <motion.dialog
      ref={dialogRef}
      id="project-collection"
      className="collection-dialog"
      aria-labelledby="collection-title"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: reducedMotion ? 0.1 : 0.3 }}
    >
      <motion.div
        className="collection-panel"
        style={{ "--accent": category.accent } as CSSProperties}
        initial={reducedMotion ? false : { y: "6vh", scale: 0.985 }}
        animate={{ y: 0, scale: 1 }}
        exit={reducedMotion ? undefined : { y: "3vh", scale: 0.99 }}
        transition={{ duration: reducedMotion ? 0.1 : 0.55, ease: [0.16, 1, 0.3, 1] }}
      >
        <header className="collection-header">
          <div className="collection-heading-wrap">
            <span className="collection-kicker">{category.eyebrow}</span>
            <h2 id="collection-title">{category.label}</h2>
            <span className="collection-total">{category.projects.length} selected projects</span>
          </div>
          <button className="close-button" type="button" onClick={onClose} aria-label="Close collection">
            <span>Close</span>
            <X size={20} />
          </button>
        </header>
        <div className="project-grid" dir="ltr">
          {category.projects.map((project, index) => (
            <FlyingProjectCard
              key={project.id}
              project={project}
              origin={origin}
              index={index}
              reducedMotion={reducedMotion}
            />
          ))}
        </div>
        <div className="collection-footer-note">Choose a project to open the live experience.</div>
      </motion.div>
    </motion.dialog>
  );
}

function App() {
  const prefersReducedMotion = useReducedMotion();
  const [manualPause, setManualPause] = useState(() => {
    if (typeof window === "undefined") return false;
    return window.localStorage.getItem("icc-motion-paused") === "true";
  });
  const [selected, setSelected] = useState<{ category: Category; origin: Origin } | null>(null);
  const lastTrigger = useRef<HTMLButtonElement | null>(null);
  const siteRef = useRef<HTMLDivElement>(null);
  const motionPaused = Boolean(prefersReducedMotion || manualPause);

  useEffect(() => {
    window.localStorage.setItem("icc-motion-paused", String(manualPause));
  }, [manualPause]);

  const openCategory = (category: Category, element: HTMLButtonElement) => {
    const rect = element.getBoundingClientRect();
    lastTrigger.current = element;
    setSelected({ category, origin: { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 } });
  };

  const closeCategory = () => {
    setSelected(null);
  };

  const updatePointerGlow = (event: ReactMouseEvent<HTMLDivElement>) => {
    if (motionPaused || !siteRef.current) return;
    siteRef.current.style.setProperty("--pointer-x", `${event.clientX}px`);
    siteRef.current.style.setProperty("--pointer-y", `${event.clientY}px`);
  };

  return (
    <div
      ref={siteRef}
      className={`site-shell${motionPaused ? " motion-paused" : ""}`}
      onMouseMove={updatePointerGlow}
    >
      <div className="ambient" aria-hidden="true">
        <span className="ambient-orb orb-one" />
        <span className="ambient-orb orb-two" />
        <span className="pointer-glow" />
        <span className="noise" />
      </div>

      <header className="site-header">
        <a className="brand" href="#top" aria-label="ICC Selected Work — back to top">
          <img src="/assets/icc-logo.png" alt="ICC — IO Code Company" />
          <span className="brand-lockup">
            <span>ICC</span>
            <span>Selected Work</span>
          </span>
        </a>
        <div className="header-meta">
          <span className="header-status"><span aria-hidden="true" /> {totalProjects} live projects</span>
          <button
            className="motion-toggle"
            type="button"
            onClick={() => setManualPause((value) => !value)}
            aria-pressed={motionPaused}
            title={motionPaused ? "Resume motion" : "Pause motion"}
          >
            {motionPaused ? <Play size={16} fill="currentColor" /> : <Pause size={16} fill="currentColor" />}
            <span>{motionPaused ? "Play" : "Pause"}</span>
          </button>
        </div>
      </header>

      <main id="top">
        <section className="hero" aria-labelledby="hero-title">
          <motion.div
            className="hero-overline"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <span>Digital products for real businesses</span>
            <span className="hero-year">Egypt · 2026</span>
          </motion.div>
          <motion.h1
            id="hero-title"
            initial={{ opacity: 0, y: 36 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.95, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          >
            <span>Selected</span>
            <span className="outline-word">Work.</span>
          </motion.h1>
          <motion.div
            className="hero-bottom"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.35 }}
          >
            <p>A curated view of websites, stores, platforms and interactive experiences built by ICC.</p>
            <a className="text-link" href="#collections">Browse collections</a>
          </motion.div>
        </section>

        <section className="collections" id="collections" aria-labelledby="collections-title">
          <div className="section-heading">
            <div>
              <span className="section-kicker">Our portfolio</span>
              <h2 id="collections-title">Choose a collection</h2>
            </div>
            <p>Open any category to see the full set.</p>
          </div>
          <div className="category-grid">
            {categories.map((category, index) => (
              <CategoryCard
                key={category.id}
                category={category}
                index={index}
                paused={motionPaused}
                onOpen={openCategory}
              />
            ))}
          </div>
        </section>

        <section className="contact-band" aria-labelledby="contact-title">
          <span className="contact-orbit" aria-hidden="true" />
          <div className="contact-copy">
            <span className="section-kicker">Start something</span>
            <h2 id="contact-title">Like what you see?</h2>
            <p>Talk to ICC about your next digital experience.</p>
          </div>
          <div className="contact-actions">
            <a href="https://wa.me/201034250425" target="_blank" rel="noopener noreferrer">
              <MessageCircle size={20} />
              <span><small>WhatsApp</small>+20 10 34250425</span>
            </a>
            <a href="tel:+201034250425">
              <Phone size={20} />
              <span><small>Call</small>+20 10 34250425</span>
            </a>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-brand">
          <img src="/assets/icc-logo.png" alt="" />
          <span>ICC — IO Code Company</span>
        </div>
        <a href="https://www.icc-collab.com/" target="_blank" rel="noopener noreferrer">
          <Globe2 size={18} />
          Explore ICC
        </a>
        <span>© {new Date().getFullYear()} ICC</span>
      </footer>

      <AnimatePresence onExitComplete={() => window.requestAnimationFrame(() => lastTrigger.current?.focus())}>
        {selected ? (
          <ProjectCollection
            key={selected.category.id}
            category={selected.category}
            origin={selected.origin}
            onClose={closeCategory}
            reducedMotion={motionPaused}
          />
        ) : null}
      </AnimatePresence>
    </div>
  );
}

export default App;
