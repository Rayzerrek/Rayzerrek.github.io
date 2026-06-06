import { LinkButton } from "@cloudflare/kumo/components/button";
import { GithubLogoIcon, LinkedinLogoIcon } from "@phosphor-icons/react";

export function SiteFooter() {
  return (
    <footer className="px-8 py-[88px] max-md:px-5 max-md:py-14" id="contact">
      <div className="flex items-end justify-between gap-8 max-md:flex-col max-md:items-start">
        <div>
          <h2 className="m-0 text-[clamp(32px,5vw,64px)] leading-[0.98] font-medium tracking-[-0.06em] text-[var(--text-h)] text-balance">
            Lorem ipsum dolor?
          </h2>
          <p className="mt-4 max-w-[560px] text-pretty">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec id
            elit non mi porta.
          </p>
        </div>
        <LinkButton
          className="min-h-[42px]"
          href="mailto:hello@example.com"
          size="lg"
          variant="primary"
        >
          Lorem
        </LinkButton>
      </div>

      <div className="mt-14 flex items-center justify-between gap-6 border-t border-[var(--border)] pt-6 max-md:flex-col max-md:items-start">
        <div className="flex items-center gap-3">
          <LinkButton
            aria-label="GitHub Kacpra"
            external
            href="https://github.com/kacpe"
            icon={<GithubLogoIcon size={20} weight="bold" aria-hidden="true" />}
            shape="square"
            size="lg"
            variant="secondary"
          />
          <LinkButton
            aria-label="LinkedIn Kacpra"
            external
            href="https://www.linkedin.com/in/kacper/"
            icon={
              <LinkedinLogoIcon size={20} weight="bold" aria-hidden="true" />
            }
            shape="square"
            size="lg"
            variant="secondary"
          />
        </div>
        <p className="m-0 font-mono text-xs">
          © 2026 Kacper. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
