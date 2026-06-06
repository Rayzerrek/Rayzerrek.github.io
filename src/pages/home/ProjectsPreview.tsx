import { ProjectCard } from "@/components/project/ProjectCard";
import { projects } from "@/data/portfolioContent";

export function ProjectsPreview() {
  return (
    <section className="border-b border-[var(--border)] px-8 py-[88px] max-md:px-5 max-md:py-14">
      <h2 className="m-0 text-[clamp(32px,5vw,64px)] leading-[0.98] font-medium tracking-[-0.06em] text-[var(--text-h)] text-balance">
        Lorem ipsum
      </h2>
      <div className="mt-8 grid gap-4 max-md:grid-cols-1 md:grid-cols-[1.2fr_0.8fr]">
        {projects.map((project) => (
          <ProjectCard
            className="first:row-span-2 max-md:first:row-auto"
            description={project.description}
            key={project.name}
            name={project.name}
            type={project.type}
          />
        ))}
      </div>
    </section>
  );
}
