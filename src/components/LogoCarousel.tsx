import { useEffect, useRef, useState } from "react";
import type { Category } from "../data/projects";
import { ProjectLogo } from "./ProjectLogo";

// Animate one original brand at a time. A single final copy makes the wrap seamless.
export function LogoCarousel({ category, index, paused }: { category: Category; index: number; paused: boolean }) {
  const viewport = useRef<HTMLSpanElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    if (!viewport.current) return;
    if (!("IntersectionObserver" in window)) { setVisible(true); return; }
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.1 });
    observer.observe(viewport.current);
    return () => observer.disconnect();
  }, []);
  const count = category.projects.length;
  const slides = count > 0 ? [...category.projects, category.projects[0]] : [];
  const animationName = "icc-slide-" + category.id;
  // A readable brand hold, followed by a fluid 800ms right-to-left transition.
  const holdSeconds = 3.0;
  const step = 3.8;
  const delay = index * 0.39;
  const isRunning = !paused && visible;
  const keyframes = Array.from({length: count}, (_, i) => {
    const start = i * 100 / count;
    const hold = (i + holdSeconds / step) * 100 / count;
    return `${start}% , ${hold}% { transform: translate3d(-${i * 100}%,0,0) }`;
  }).join("\n") + `\n100% { transform: translate3d(-${count * 100}%,0,0) }`;
  return (
    <span className="logo-carousel" ref={viewport} aria-hidden="true" dir="ltr">
      {count > 0 && <style>{`@keyframes ${animationName} { ${keyframes} }`}</style>}
      <span className="logo-track" style={{
        animationName: count > 0 ? animationName : "none",
        animationDuration: `${count * step}s`,
        animationDelay: `${delay}s`,
        animationPlayState: isRunning ? "running" : "paused",
      }}>
        {slides.map((project, index) => <span className="logo-slide" key={project.id + index}>
          <ProjectLogo project={project} decorative eager={index === 0}/>
        </span>)}
      </span>
      <span className="logo-light-sweep" style={{
        animationDuration: `${step}s`,
        animationDelay: `${delay}s`,
        animationPlayState: isRunning ? "running" : "paused",
      }}/>
    </span>
  );
}
