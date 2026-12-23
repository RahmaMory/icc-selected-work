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
  const slides = count > 1 ? [...category.projects, category.projects[0]] : category.projects;
  const animationName = "icc-slide-" + category.id;
  // Hold each brand for 2.5s, then slide for 0.7s. Stagger the cards, not the logos.
  const step = 3.2;
  const keyframes = Array.from({length: count}, (_, i) => {
    const start = i * 100 / count;
    const hold = (i + 2.5 / step) * 100 / count;
    return `${start}% , ${hold}% { transform: translate3d(-${i * 100}%,0,0) }`;
  }).join("\n") + `\n100% { transform: translate3d(-${count * 100}%,0,0) }`;
  return (
    <span className="logo-carousel" ref={viewport} aria-hidden="true" dir="ltr">
      {count > 1 && <style>{`@keyframes ${animationName} { ${keyframes} }`}</style>}
      <span className="logo-track" style={{
        animationName: count > 1 ? animationName : "none",
        animationDuration: `${count * step}s`,
        animationDelay: `${index * 0.48}s`,
        animationPlayState: paused || !visible ? "paused" : "running",
      }}>
        {slides.map((project, index) => <span className="logo-slide" key={project.id + index}>
          <ProjectLogo project={project} decorative eager={index === 0}/>
        </span>)}
      </span>
    </span>
  );
}
