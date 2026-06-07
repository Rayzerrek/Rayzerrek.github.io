import Link from "next/link";
import { ArrowUpRightIcon } from "@phosphor-icons/react/dist/ssr/ArrowUpRight";
import { CloudLightningIcon } from "@phosphor-icons/react/dist/ssr/CloudLightning";
import { StackSimpleIcon } from "@phosphor-icons/react/dist/ssr/StackSimple";
import { Button } from "@/components/ui/button";

const notes = [
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
  "Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  "Ut enim ad minim veniam, quis nostrud exercitation ullamco.",
];

export default function Home() {
  return (
    <div className="py-20 sm:py-28 lg:py-36">
      <section className="grid gap-14 lg:grid-cols-[1fr_20rem] lg:items-end">
        <div>
          <p className="mb-7 font-mono text-xs tracking-[0.28em] text-[var(--cloudflare)] uppercase">
            Portfolio / placeholder
          </p>
          <h1 className="max-w-4xl font-serif text-6xl leading-[0.9] tracking-[-0.06em] text-balance sm:text-8xl lg:text-9xl">
            Lorem ipsum dolor sit.
          </h1>
        </div>
        <div className="border-l border-[var(--cloudflare)]/50 pl-5 text-sm leading-7 text-[var(--muted)]">
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor
            incididunt ut labore.
          </p>
        </div>
      </section>

      <section className="mt-24 grid gap-4 md:grid-cols-3">
        {notes.map((note, index) => (
          <article
            key={note}
            className="group min-h-56 border border-white/10 bg-white/[0.03] p-6 transition-colors hover:border-[var(--cloudflare)]/70"
          >
            <div className="mb-12 flex items-center justify-between">
              <span className="font-mono text-xs text-[var(--muted)]">0{index + 1}</span>
              {index === 0 ? (
                <CloudLightningIcon
                  size={22}
                  weight="duotone"
                  className="text-[var(--cloudflare)]"
                />
              ) : (
                <StackSimpleIcon size={22} weight="duotone" className="text-[var(--cloudflare)]" />
              )}
            </div>
            <p className="max-w-64 text-sm leading-7 text-[var(--foreground)]/78">{note}</p>
          </article>
        ))}
      </section>

      <section className="mt-24 flex flex-col gap-6 border-y border-white/10 py-10 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-xl text-sm leading-7 text-[var(--muted)]">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt
          ut labore et dolore magna aliqua.
        </p>
        <div className="flex gap-3">
          <Button
            nativeButton={false}
            render={<Link href="/projects" />}
            className="h-auto rounded-none border-white/12 bg-[var(--foreground)] px-4 py-3 text-[var(--background)] hover:bg-[#fff7ed] active:translate-y-0 active:scale-[0.98]"
          >
            Projects
            <ArrowUpRightIcon size={16} weight="bold" aria-hidden="true" />
          </Button>
          <Button
            nativeButton={false}
            render={<Link href="/achievements" />}
            className="h-auto rounded-none border-white/12 bg-transparent px-4 py-3 text-[var(--foreground)] hover:border-[var(--cloudflare)]/80 hover:bg-white/[0.03] active:translate-y-0 active:scale-[0.98]"
          >
            Achievements
          </Button>
        </div>
      </section>
    </div>
  );
}
