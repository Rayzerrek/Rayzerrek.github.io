import { PageHeader } from "@/components/PageHeader";
import { projects } from "@/data/portfolioContent";
import { LayerCard } from "@cloudflare/kumo/components/layer-card";

export function ProjectsPage() {
  return (
    <section className="border-b border-[var(--border)] px-8 py-[88px] max-md:px-5 max-md:py-14">
      <PageHeader
        title="Lorem Ipsum"
        description="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur blandit tempus porttitor."
      />
      <div className="mt-10 grid gap-4">
        {projects.map((project) => (
          <LayerCard
            className="min-h-0 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-[30px] md:grid md:grid-cols-[0.8fr_1.2fr] md:gap-12"
            key={project.name}
            render={<article />}
          >
            <div className="grid content-start gap-4">
              <p className="m-0 font-mono text-xs tracking-[0.16em] text-[var(--accent)] uppercase">
                {project.type}
              </p>
              <h2 className="text-[clamp(30px,4vw,56px)] leading-none font-medium tracking-[-0.06em] text-[var(--text-h)]">
                {project.name}
              </h2>
            </div>
            <p className="m-0 max-w-[42rem] text-lg leading-relaxed">
              {project.detail}
            </p>
          </LayerCard>
        ))}
      </div>
    </section>
  );
}
