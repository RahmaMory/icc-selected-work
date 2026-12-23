import { useState } from "react";
import type { Project } from "../data/projects";

export function ProjectLogo({ project, decorative = false, eager = false }: {
  project: Project; decorative?: boolean; eager?: boolean;
}) {
  const [failed, setFailed] = useState(false);
  return (
    <span className="logo-frame">
      {failed ? <span className="logo-fallback" aria-hidden={decorative}>{project.initials}</span> :
        <img src={project.image} alt={decorative ? "" : project.name}
          loading={eager ? "eager" : "lazy"} decoding="async" onError={() => setFailed(true)} />}
    </span>
  );
}
