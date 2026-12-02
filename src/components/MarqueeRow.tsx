import { ProjectCard } from "./ProjectCard";
import type { Project } from "../data";

export function MarqueeRow({
  items,
  reverse = false,
  pauseOnHover = false,
}: {
  items: Project[];
  reverse?: boolean;
  pauseOnHover?: boolean;
}) {
  const loop = [...items, ...items];
  return (
    <div className={`overflow-hidden ${pauseOnHover ? "marquee-pausable" : ""}`}>
      <div className={`marquee-track ${reverse ? "reverse" : ""}`}>
        {loop.map((p, i) => (
          <ProjectCard key={`${p.name}-${i}`} project={p} />
        ))}
      </div>
    </div>
  );
}
