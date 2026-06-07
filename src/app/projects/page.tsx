import { ArrowUpRightIcon } from "@phosphor-icons/react/dist/ssr/ArrowUpRight";
import { BracketsCurlyIcon } from "@phosphor-icons/react/dist/ssr/BracketsCurly";
import { Button } from "@/components/ui/button";

const projects = [
  {
    title: "Lorem project one",
    meta: "Placeholder / 2026",
    body: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt.",
  },
  {
    title: "Lorem project two",
    meta: "Placeholder / 2026",
    body: "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip.",
  },
  {
    title: "Lorem project three",
    meta: "Placeholder / 2026",
    body: "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat.",
  },
];

export default function ProjectsPage() {
  return (
    <div className="py-20 sm:py-28">
      <section className="max-w-4xl">
        <p className="mb-7 font-mono text-xs tracking-[0.28em] text-[var(--cloudflare)] uppercase">
          Projects
        </p>
        <h1 className="font-serif text-6xl leading-[0.92] tracking-[-0.055em] text-balance sm:text-8xl">
          Lorem ipsum projects.
        </h1>
        <p className="mt-8 max-w-2xl text-sm leading-7 text-[var(--muted)]">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt
          ut labore et dolore magna aliqua.
        </p>
      </section>

      <section className="mt-20 divide-y divide-white/10 border-y border-white/10">
        {projects.map((project, index) => (
          <article
            key={project.title}
            className="grid gap-8 py-8 md:grid-cols-[9rem_1fr_2rem] md:items-start"
          >
            <div className="flex items-center gap-3 font-mono text-xs tracking-[0.18em] text-[var(--muted)] uppercase">
              <BracketsCurlyIcon size={18} weight="bold" className="text-[var(--cloudflare)]" />0
              {index + 1}
            </div>
            <div>
              <p className="mb-3 font-mono text-xs text-[var(--muted)]">{project.meta}</p>
              <h2 className="text-2xl tracking-[-0.03em] text-[var(--foreground)]">
                {project.title}
              </h2>
              <p className="mt-4 max-w-2xl text-sm leading-7 text-[var(--muted)]">{project.body}</p>
            </div>
            <Button
              nativeButton={false}
              render={
                <a
                  href="https://example.com"
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${project.title} placeholder link`}
                />
              }
              size="icon-lg"
              variant="outline"
              className="size-10 rounded-none border-white/10 bg-transparent text-[var(--muted)] hover:border-[var(--cloudflare)] hover:bg-white/[0.03] hover:text-[var(--foreground)] active:translate-y-0"
            >
              <ArrowUpRightIcon size={16} weight="bold" aria-hidden="true" />
            </Button>
          </article>
        ))}
      </section>
    </div>
  );
}
