import { LayerCard } from "@cloudflare/kumo/components/layer-card";
import { cn } from "@cloudflare/kumo/utils";

interface ProjectCardProps {
  className?: string;
  description: string;
  name: string;
  type: string;
}

export function ProjectCard({
  className,
  description,
  name,
  type,
}: ProjectCardProps) {
  return (
    <LayerCard
      className={cn(
        "flex min-h-[260px] flex-col rounded-xl border border-[var(--border)] bg-[var(--surface)] p-[30px] transition duration-200 ease-out hover:-translate-y-0.5 hover:shadow-[0_2px_12px_rgb(0_0_0_/_0.04)] motion-reduce:transition-none motion-reduce:hover:translate-y-0",
        className,
      )}
      render={<article />}
    >
      <div className="grid gap-4">
        <p className="m-0 font-mono text-xs tracking-[0.16em] text-[var(--accent)] uppercase">
          {type}
        </p>
        <h3 className="text-[clamp(26px,3vw,42px)] leading-[1.02] font-medium tracking-[-0.04em] text-[var(--text-h)] text-balance">
          {name}
        </h3>
      </div>
      <p className="mt-auto max-w-[34rem] text-pretty">{description}</p>
    </LayerCard>
  );
}
