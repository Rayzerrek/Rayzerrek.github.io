import { stack } from "@/data/portfolioContent";
import { LayerCard } from "@cloudflare/kumo/components/layer-card";

export function StackSection() {
  return (
    <section className="grid gap-[18px] border-b border-[var(--border)] px-8 py-[88px] max-md:grid-cols-1 max-md:px-5 max-md:py-14 md:grid-cols-[0.85fr_1.15fr]">
      <LayerCard className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-8">
        <h2 className="m-0 text-[clamp(32px,5vw,64px)] leading-[0.98] font-medium tracking-[-0.06em] text-[var(--text-h)] text-balance">
          Dolor sit amet.
        </h2>
        <p className="mt-4 max-w-[34rem] text-pretty">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vestibulum id
          ligula porta felis.
        </p>
      </LayerCard>
      <ul
        className="m-0 flex list-none flex-wrap content-start items-center gap-2.5 p-0"
        aria-label="Technologie"
      >
        {stack.map((item) => (
          <li
            className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-3.5 py-3 font-mono text-[13px] text-[var(--text-h)]"
            key={item}
          >
            {item}
          </li>
        ))}
      </ul>
    </section>
  );
}
