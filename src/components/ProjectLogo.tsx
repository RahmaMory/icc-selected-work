import { useState } from "react";
import type { Project } from "../data/projects";

export function ProjectLogo({ project, decorative = false, eager = false }: {
  project: Project; decorative?: boolean; eager?: boolean;
}) {
  const [failed, setFailed] = useState(false);
  const cover = decorative ? project.coverImage : undefined;
  return (
    <span className={cover ? "logo-frame logo-frame--cover" : "logo-frame"}>
      {failed ? <span className="logo-fallback" aria-hidden={decorative}>{project.initials}</span> :
        <img src={cover ?? project.image} alt={decorative ? "" : project.name}
          loading={eager ? "eager" : "lazy"} decoding="async" onError={() => setFailed(true)} />}
    </span>
  );
}
