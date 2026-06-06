import { LinkButton, buttonVariants } from "@cloudflare/kumo/components/button";
import { cn } from "@cloudflare/kumo/utils";
import { Link } from "@tanstack/react-router";

export function HeroSection() {
  return (
    <section className="grid items-end gap-12 border-b border-[var(--border)] px-8 py-20 pb-24 max-md:grid-cols-1 max-md:px-5 max-md:py-14 md:grid-cols-[minmax(0,1.06fr)_minmax(320px,0.94fr)]">
      <div className="max-w-[760px]">
        <p className="m-0 font-mono text-xs tracking-[0.16em] text-[var(--accent)] uppercase">
          Lorem / ipsum / dolor
        </p>
        <h1 className="mt-[18px] max-w-[10ch] text-[clamp(54px,9.4vw,118px)] leading-[0.92] font-medium tracking-[-0.075em] text-[var(--text-h)] text-balance">
          Lorem ipsum dolor sit amet.
        </h1>
        <p className="mt-6 max-w-[520px] text-[clamp(18px,2vw,22px)] leading-[1.45] text-pretty">
          Consectetur adipiscing elit. Integer posuere erat a ante venenatis
          dapibus.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <LinkButton
            className="min-h-[42px]"
            href="mailto:hello@example.com"
            size="lg"
            variant="primary"
          >
            Lorem
          </LinkButton>
          <Link
            className={cn(
              buttonVariants({ size: "lg", variant: "secondary" }),
              "min-h-[42px] no-underline transition duration-200 active:scale-[0.98] motion-reduce:transition-none",
            )}
            to="/projects"
          >
            Ipsum
          </Link>
        </div>
      </div>

      <figure className="relative m-0 overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)] after:absolute after:inset-0 after:bg-linear-to-b after:from-transparent after:from-55% after:to-[color-mix(in_srgb,var(--bg)_86%,transparent)]">
        <img
          className="block aspect-4/3 h-auto w-full object-cover grayscale-[0.9] saturate-[0.7] contrast-[1.06]"
          src="https://picsum.photos/seed/minimal-edge-workstation/1200/900"
          width="1200"
          height="900"
          alt="Minimalne biurko z laptopem i spokojnym swiatlem"
        />
        <figcaption className="absolute right-4 bottom-4 left-4 z-[1] flex items-center justify-between gap-3 font-mono text-xs text-[var(--text-h)]">
          <span>lorem ipsum</span>
          <span>dolor sit</span>
        </figcaption>
      </figure>
    </section>
  );
}
