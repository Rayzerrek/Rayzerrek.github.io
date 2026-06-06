import { Link } from "@tanstack/react-router";

const navLinkClassName =
  "text-sm no-underline transition hover:text-[var(--text-h)] [&.active]:text-[var(--text-h)]";

export function SiteNav() {
  return (
    <nav
      className="sticky top-0 z-10 flex min-h-[68px] items-center justify-between border-b border-[var(--border)] bg-[color-mix(in_srgb,var(--bg)_88%,transparent)] px-8 backdrop-blur-md max-md:px-5"
      aria-label="Glowne"
    >
      <Link
        className="flex items-center gap-2.5 font-mono text-sm text-[var(--text-h)] no-underline"
        to="/"
        aria-label="Strona glowna"
      >
        <span
          className="h-2.5 w-2.5 rounded-sm bg-[var(--accent)]"
          aria-hidden="true"
        />
        lorem.dev
      </Link>
      <div className="flex items-center gap-5 max-md:gap-3.5">
        <Link className={navLinkClassName} to="/projects">
          Projects
        </Link>
        <Link className={navLinkClassName} to="/achievements">
          Achievements
        </Link>
        <a className={navLinkClassName} href="mailto:hello@example.com">
          Contact
        </a>
      </div>
    </nav>
  );
}
