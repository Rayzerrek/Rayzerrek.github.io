import { faGithub, faLinkedinIn } from "@fortawesome/free-brands-svg-icons";

import type { IconDefinition } from "@fortawesome/free-brands-svg-icons";

import "./style.css";

type Page = "about" | "projects" | "achievements";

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

type Route = {
  page: Page;
  href: string;
  label: string;
  render: () => string;
};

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

function escapeHtml(value: string): string {
  return value.replace(/[&<>'"]/g, (character) => {
    if (character === "&") {
      return "&amp;";
    }

    if (character === "<") {
      return "&lt;";
    }

    if (character === ">") {
      return "&gt;";
    }

    if (character === "'") {
      return "&#39;";
    }

    return "&quot;";
  });
}

function renderAbout(): string {
  return `
    <section class="space-y-5">
      <p class="mt-0 text-lg leading-snug text-neutral-950">Hello! I'm Kacper.</p>
      <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. I build small, practical things for the web and prefer interfaces that are easy to read.</p>
      <p>Nullam id dolor id nibh ultricies vehicula ut id elit. You can find selected work in <a class="text-link" href="/projects" data-route>projects</a> and a few notes in <a class="text-link" href="/achievements" data-route>achievements</a>.</p>

      <h2 id="contact" class="pt-5 text-2xl font-semibold leading-tight tracking-[-0.02em] text-neutral-950">Contact</h2>
      <p>Never hesitate to send an email to <a class="text-link" href="mailto:ficek.kacper@wp.pl">ficek.kacper@wp.pl</a>. Lorem ipsum dolor sit amet.</p>

    </section>
  `;
}

function renderProjects(): string {
  const items = projects.map(renderProject).join("");

  return `
    <section>
      <h1 class="mt-0 text-3xl font-medium leading-tight tracking-[-0.035em] text-neutral-950">Projects</h1>
      <p class="mt-5">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Selected work appears below as a plain list.</p>
      <div class="mt-9 grid gap-9">${items}</div>
    </section>
  `;
}

function renderProject(project: Project): string {
  return `
    <article class="space-y-2">
      <h2 class="text-xl font-semibold leading-tight tracking-[-0.01em] text-neutral-950">
        <a href="${escapeHtml(project.href)}" target="_blank" rel="noopener noreferrer">${escapeHtml(project.title)}</a>
      </h2>
      <p class="text-sm text-stone-500">${escapeHtml(project.meta)}</p>
      <p>${escapeHtml(project.body)}</p>
    </article>
  `;
}

function renderAchievements(): string {
  const items = achievements.map(renderAchievement).join("");

  return `
    <section>
      <h1 class="mt-0 text-3xl font-medium leading-tight tracking-[-0.035em] text-neutral-950">Achievements</h1>
      <p class="mt-5">Lorem ipsum dolor sit amet, consectetur adipiscing elit. A short placeholder list of milestones.</p>
      <div class="mt-9 grid gap-9">${items}</div>
    </section>
  `;
}

function renderAchievement(achievement: Achievement): string {
  return `
    <article class="space-y-2">
      <h2 class="text-xl font-semibold leading-tight tracking-[-0.01em] text-neutral-950">${escapeHtml(achievement.title)}</h2>
      <p class="text-sm text-stone-500">${escapeHtml(achievement.period)}</p>
      <p>${escapeHtml(achievement.body)}</p>
    </article>
  `;
}

function renderIconPaths(pathData: IconDefinition["icon"][4]): string {
  if (typeof pathData === "string") {
    return `<path fill="currentColor" d="${escapeHtml(pathData)}"></path>`;
  }

  return pathData
    .map((path) => `<path fill="currentColor" d="${escapeHtml(path)}"></path>`)
    .join("");
}

function renderSocialIcon(icon: IconDefinition): string {
  const [width, height, , , pathData] = icon.icon;

  return `
    <svg class="size-4" viewBox="0 0 ${width} ${height}" role="img" aria-hidden="true" focusable="false">
      ${renderIconPaths(pathData)}
    </svg>
  `;
}

function renderSocialLinks(): string {
  return socialLinks
    .map(
      (link) => `
        <a class="social-link inline-flex size-8 items-center justify-center text-stone-500" href="${escapeHtml(link.href)}" target="_blank" rel="noopener noreferrer" aria-label="${escapeHtml(link.label)}">
          ${renderSocialIcon(link.icon)}
        </a>
      `,
    )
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
      const className = isActive
        ? "font-semibold text-neutral-950"
        : "text-neutral-700";
      const ariaCurrent = isActive ? ' aria-current="page"' : "";

      return `<a class="${className}" href="${escapeHtml(route.href)}" data-route${ariaCurrent}>${escapeHtml(route.label)}</a>`;
    })
    .join("");
}

function renderApp(currentRoute: Route): string {
  return `
    <div class="mx-auto flex min-h-svh w-full max-w-[820px] flex-col px-4 pt-8 text-[16px] leading-[1.55] text-stone-700 sm:pt-20">
      <div class="flex flex-col gap-8 sm:flex-row sm:gap-0">
        <aside class="shrink-0 sm:w-[30%] sm:pr-6">
          <header class="text-[2.1rem] font-medium leading-none tracking-[-0.045em] text-neutral-950">
            <a href="/" data-route>Kacper Ficek</a>
          </header>
          <nav class="mt-4 flex flex-wrap gap-x-4 gap-y-2 sm:flex-col" aria-label="Main navigation">
            ${renderNav(currentRoute)}
          </nav>
        </aside>
        <main class="min-w-0 sm:w-[70%]" id="main-content">${currentRoute.render()}</main>
      </div>
      <footer class="mt-auto py-6 pt-12 text-center text-sm text-stone-500">
        <div class="flex flex-col items-center gap-4">
          <nav class="flex items-center justify-center gap-2" aria-label="Social links">
            ${renderSocialLinks()}
          </nav>
          <p>© 2026 Kacper Ficek. All rights reserved.</p>
        </div>
      </footer>
    </div>
  `;
}

function startApp(root: HTMLElement): void {
  const render = (): void => {
    root.innerHTML = renderApp(routeFromPath(window.location.pathname));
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

    if (
      link === null ||
      link.target !== "" ||
      link.origin !== window.location.origin
    ) {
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

  window.addEventListener("popstate", render);
  render();
}

const app = document.querySelector<HTMLElement>("#app");

if (app === null) {
  throw new Error("App root element not found");
}
startApp(app);
