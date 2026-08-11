import { faGithub, faLinkedinIn } from "@fortawesome/free-brands-svg-icons";
import "@fontsource-variable/hanken-grotesk";
import "@fontsource/cormorant-garamond/400-italic.css";
import "@fontsource/cormorant-garamond/400.css";

import type { IconDefinition } from "@fortawesome/free-brands-svg-icons";

import "./style.css";

type HttpsUrl = `https://${string}`;

type Project = {
  title: string;
  meta: string;
  body: string;
  href: HttpsUrl;
};

type Achievement = {
  title: string;
  period: string;
  body: string;
};

type SocialLink = {
  label: string;
  href: HttpsUrl;
  icon: IconDefinition;
};

type ListItem = {
  label: string;
  title: string;
  body: string;
  href?: HttpsUrl;
};

type Route = {
  page: "about" | "projects" | "achievements";
  href: string;
  label: string;
  render: () => string;
};

const EMAIL = "ficek.kacper@wp.pl";

const projects: Project[] = [
  {
    title: "Lorem ipsum project",
    meta: "Placeholder / 2026",
    body: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer vitae lacus non ipsum posuere luctus.",
    href: "https://example.com",
  },
  {
    title: "Dolor sit amet",
    meta: "Placeholder / 2025",
    body: "Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam.",
    href: "https://example.com",
  },
  {
    title: "Consectetur adipiscing",
    meta: "Placeholder / 2024",
    body: "Quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
    href: "https://example.com",
  },
];

const achievements: Achievement[] = [
  {
    title: "Lorem achievement one",
    period: "2026",
    body: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Praesent commodo cursus magna.",
  },
  {
    title: "Lorem achievement two",
    period: "2025",
    body: "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.",
  },
  {
    title: "Lorem achievement three",
    period: "2024",
    body: "Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim.",
  },
];

const socialLinks: SocialLink[] = [
  {
    label: "GitHub",
    href: "https://github.com/placeholder",
    icon: faGithub,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/placeholder",
    icon: faLinkedinIn,
  },
];

const HTML_ESCAPES: Record<string, string> = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  "'": "&#39;",
  '"': "&quot;",
};

function escapeHtml(value: string): string {
  return value.replace(/[&<>'"]/g, (character) => HTML_ESCAPES[character]);
}

function renderPageHeader(title: string, lead: string): string {
  return `
    <h1 class="mt-3 font-serif font-normal text-[2.4rem] leading-[1.05] tracking-[-0.04em] text-foreground sm:text-[2.6rem]">
      ${escapeHtml(title)}
    </h1>
    <p class="mt-5 leading-[1.55] text-[1rem] text-muted">${escapeHtml(lead)}</p>
  `;
}

function renderListItem(item: ListItem): string {
  const { href, label, title, body } = item;

  const content = `
    <span class="text-sm text-muted">${escapeHtml(label)}</span>
    <div class="min-w-0">
      <h2 class="text-[1.35rem] font-medium leading-snug tracking-[-0.02em] text-foreground transition-colors group-hover:text-accent">
        ${escapeHtml(title)}
      </h2>
      <p class="mt-2 text-sm leading-relaxed text-muted">
        ${escapeHtml(body)}
      </p>
    </div>
  `;

  if (href === undefined) {
    return `
      <article class="border-b border-border last:border-b-0">
        <div class="grid gap-1 py-6 md:grid-cols-[6.5rem_1fr] md:gap-8">
          ${content}
        </div>
      </article>
    `;
  }

  return `
    <article class="border-b border-border last:border-b-0">
      <a
        class="group grid gap-1 py-6 md:grid-cols-[9rem_1fr_auto] md:items-baseline md:gap-8"
        href="${escapeHtml(href)}"
        target="_blank"
        rel="noopener noreferrer"
      >
        ${content}
        <span class="hidden self-center text-accent transition-transform duration-200 group-hover:translate-x-1 md:block">
          <svg class="h-4 w-4" viewBox="0 0 16 16" aria-hidden="true">
            <use href="/arrow.svg#arrow" />
          </svg>
        </span>
      </a>
    </article>
  `;
}

function renderAbout(): string {
  return `
    <section>
      <h1 class="font-serif text-[2.5rem] font-normal leading-[1.02] tracking-[-0.04em] text-foreground sm:text-[2.8rem]">
        Hello! I'm <span class="italic text-accent">Kacper.</span>
      </h1>
      <p class="mt-7 leading-[1.55] text-[1rem] text-muted">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. I build small,
        practical things for the web and prefer interfaces that are easy to
        read.
      </p>
      <p class="mt-4 leading-[1.55] text-[1rem] text-muted">
        Nullam id dolor id nibh ultricies vehicula ut id elit. You can find
        selected work in <a class="link" href="/projects" data-route>projects</a>
        and a few notes in
        <a class="link" href="/achievements" data-route>achievements</a>.
      </p>

      <h2 id="contact" class="pt-7 font-serif text-2xl font-normal tracking-[-0.02em] text-foreground">
        Contact
      </h2>
      <p class="mt-4 leading-[1.55] text-[1rem] text-muted">
        Never hesitate to send an email to
        <a class="link" href="mailto:${EMAIL}">${EMAIL}</a>. Lorem ipsum dolor
        sit amet.
      </p>

      <div class="mt-8 flex flex-wrap gap-3">
        <a class="btn btn-primary" href="mailto:${EMAIL}">Email me</a>
        <a class="btn btn-ghost" href="/projects" data-route>View projects</a>
      </div>
    </section>
  `;
}

function renderProjects(): string {
  const rows = projects
    .map(({ meta, title, body, href }) =>
      renderListItem({ label: meta, title, body, href }),
    )
    .join("");

  return `
    <section>
      ${renderPageHeader(
        "Projects",
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Selected work appears below as a plain list.",
      )}
      <div class="mt-8">${rows}</div>
    </section>
  `;
}

function renderAchievements(): string {
  const rows = achievements
    .map(({ period, title, body }) =>
      renderListItem({ label: period, title, body }),
    )
    .join("");

  return `
    <section>
      ${renderPageHeader(
        "Achievements",
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. A short placeholder list of milestones.",
      )}
      <div class="mt-8">${rows}</div>
    </section>
  `;
}

function renderSocialLinks(): string {
  return socialLinks
    .map((link) => {
      const [width, height, , , pathData] = link.icon.icon;
      const paths = typeof pathData === "string" ? [pathData] : pathData;
      const pathMarkup = paths
        .map(
          (path) => `<path fill="currentColor" d="${escapeHtml(path)}"></path>`,
        )
        .join("");

      return `
        <a
          class="inline-flex size-9 items-center justify-center rounded-md text-muted transition-colors hover:bg-foreground/5 hover:text-foreground"
          href="${escapeHtml(link.href)}"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="${escapeHtml(link.label)}"
        >
          <svg class="size-4" viewBox="0 0 ${width} ${height}" role="img" aria-hidden="true" focusable="false">
            ${pathMarkup}
          </svg>
        </a>
      `;
    })
    .join("");
}

const homeRoute: Route = {
  page: "about",
  href: "/",
  label: "About",
  render: renderAbout,
};

const routes: Route[] = [
  homeRoute,
  {
    page: "projects",
    href: "/projects",
    label: "Projects",
    render: renderProjects,
  },
  {
    page: "achievements",
    href: "/achievements",
    label: "Achievements",
    render: renderAchievements,
  },
];

function normalizePathname(pathname: string): string {
  const normalized = pathname.replace(/\/+$/, "");

  return normalized === "" ? "/" : normalized;
}

function findRoute(pathname: string): Route | undefined {
  const normalizedPathname = normalizePathname(pathname);

  return routes.find((route) => route.href === normalizedPathname);
}

function routeFromPath(pathname: string): Route {
  return findRoute(pathname) ?? homeRoute;
}

function renderNav(currentRoute: Route): string {
  return routes
    .map((route) => {
      const isActive = route.page === currentRoute.page;
      const ariaCurrent = isActive ? ' aria-current="page"' : "";

      return `<a class="nav-link${isActive ? " is-active" : ""}" href="${escapeHtml(route.href)}" data-route${ariaCurrent}>${escapeHtml(route.label)}</a>`;
    })
    .join("");
}

function renderAside(currentRoute: Route): string {
  return `
    <aside class="shrink-0 sm:w-[30%] sm:pr-10 lg:pr-12">
      <header>
        <a class="font-serif text-[2.1rem] font-normal leading-none tracking-[-0.045em] text-foreground" href="/" data-route>
          Kacper Ficek
        </a>
      </header>

      <nav class="mt-7 flex flex-wrap gap-x-5 gap-y-2 sm:flex-col sm:gap-y-1" aria-label="Main navigation">
        ${renderNav(currentRoute)}
      </nav>

      <div class="pt-6">
        <a class="btn btn-primary w-full" href="mailto:${EMAIL}">Email me</a>
      </div>
    </aside>
  `;
}

function renderFooter(): string {
  return `
    <footer class="mt-16 pt-10 text-center">
      <div class="mb-5 flex items-center justify-center gap-1">
        ${renderSocialLinks()}
      </div>
      <p class="text-sm text-muted">© 2026 Kacper Ficek. All rights reserved.</p>
    </footer>
  `;
}

function renderApp(currentRoute: Route): string {
  return `
    <div class="relative min-h-svh bg-background text-foreground">
      <div class="background-grid" aria-hidden="true"></div>
      <div class="relative z-10 mx-auto flex min-h-svh w-full max-w-[860px] flex-col px-6 pt-16 pb-24 sm:px-8">
        <div class="flex flex-col gap-12 sm:flex-row sm:gap-0">
          ${renderAside(currentRoute)}
          <main class="min-w-0 sm:w-[70%]" id="main-content">${currentRoute.render()}</main>
        </div>
        ${renderFooter()}
      </div>
    </div>
  `;
}

function updateNavState(currentRoute: Route): void {
  document.querySelectorAll<HTMLAnchorElement>(".nav-link").forEach((link) => {
    const isActive = normalizePathname(link.pathname) === currentRoute.href;
    link.classList.toggle("is-active", isActive);
    if (isActive) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  });
}

function startApp(root: HTMLElement): void {
  const render = (): void => {
    const route = routeFromPath(window.location.pathname);

    document.title =
      route.page === "about"
        ? "Kacper Ficek — Portfolio"
        : `${route.label} — Kacper Ficek`;

    const mainContent = document.getElementById("main-content");
    if (mainContent === null) {
      root.innerHTML = renderApp(route);
      return;
    }

    mainContent.innerHTML = route.render();
    updateNavState(route);
  };

  root.addEventListener("click", (event) => {
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.altKey ||
      event.ctrlKey ||
      event.shiftKey
    ) {
      return;
    }

    const target = event.target;

    if (!(target instanceof Element)) {
      return;
    }

    const link = target.closest<HTMLAnchorElement>("a[data-route]");

    if (link === null || link.origin !== window.location.origin) {
      return;
    }

    const route = findRoute(link.pathname);

    if (route === undefined) {
      return;
    }

    event.preventDefault();

    if (normalizePathname(window.location.pathname) !== route.href) {
      window.history.pushState({}, "", route.href);
      render();
    }

    window.scrollTo({ top: 0 });
  });

  window.addEventListener("popstate", () => {
    render();
    window.scrollTo({ top: 0 });
  });
  render();
}

const app = document.querySelector<HTMLElement>("#app");

if (app === null) {
  throw new Error("App root element not found");
}
startApp(app);
