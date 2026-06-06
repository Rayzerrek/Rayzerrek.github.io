import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteNav } from "@/components/layout/SiteNav";

import type { ReactNode } from "react";

interface SiteLayoutProps {
  children: ReactNode;
}

export function SiteLayout({ children }: SiteLayoutProps) {
  return (
    <>
      <a
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-20 focus:rounded-lg focus:bg-[var(--surface)] focus:px-4 focus:py-2 focus:text-[var(--text-h)] focus:ring-2 focus:ring-[var(--accent)] focus:outline-none"
        href="#content"
      >
        Skip to content
      </a>
      <main className="min-h-dvh text-[var(--text)]" id="content">
        <div className="mx-auto min-h-svh w-full max-w-[1180px] border-x border-[var(--border)]">
          <SiteNav />
          {children}
          <SiteFooter />
        </div>
      </main>
    </>
  );
}
