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
  page: "about" | "projects" | "achievements" | "not-found";
  href: string;
  label: string;
  render: () => string;
};

type Theme = "light" | "dark";

function getStoredTheme(): Theme | null {
  try {
    const stored = localStorage.getItem("theme");
    if (stored === "light" || stored === "dark") return stored;
  } catch {
    /* localStorage unavailable */
  }
  return null;
}

function getSystemTheme(): Theme {
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

function getCurrentTheme(): Theme {
  return getStoredTheme() ?? getSystemTheme();
}

function applyTheme(theme: Theme): void {
  document.documentElement.setAttribute("data-theme", theme);
}

function setTheme(theme: Theme): void {
  applyTheme(theme);
  try {
    localStorage.setItem("theme", theme);
  } catch {
    /* localStorage unavailable */
  }
}

function toggleTheme(): void {
  setTheme(getCurrentTheme() === "dark" ? "light" : "dark");
}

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

const notFoundMessages: string[] = [
  "This page wandered off. Let's get you back.",
  "404 — the page that exists in theory, not in practice.",
  "Nothing here but pixels and potential.",
  "You've reached the edge of the portfolio. Turn back?",
  "This URL leads nowhere interesting. Unlike the rest of the site.",
  "The page you're looking for is in another castle.",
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
        <a class="link" href="mailto:${EMAIL}">${EMAIL}</a>
        <button class="copy-email" type="button" aria-label="Copy email address" data-copy-email>${COPY_ICON}</button>.
        Lorem ipsum dolor sit amet.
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

function renderNotFound(): string {
  const message =
    notFoundMessages[Math.floor(Math.random() * notFoundMessages.length)] ??
    notFoundMessages[0];

  return `
    <section class="not-found">
      <div class="not-found__code" aria-hidden="true">404</div>
      <p class="not-found__message">${escapeHtml(message)}</p>
      <a class="btn btn-primary" href="/" data-route>Back home</a>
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

const SUN_ICON = `
  <svg class="theme-toggle__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
  </svg>
`;

const MOON_ICON = `
  <svg class="theme-toggle__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
  </svg>
`;

const COPY_ICON = `
  <svg class="copy-email__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
    <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
  </svg>
`;

function renderThemeToggle(): string {
  return `
    <button class="theme-toggle" type="button" aria-label="Toggle color theme" data-theme-toggle>
      <span class="theme-toggle__sun">${SUN_ICON}</span>
      <span class="theme-toggle__moon">${MOON_ICON}</span>
    </button>
  `;
}

const homeRoute: Route = {
  page: "about",
  href: "/",
  label: "About",
  render: renderAbout,
};

const notFoundRoute: Route = {
  page: "not-found",
  href: "/404",
  label: "404",
  render: renderNotFound,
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
  return findRoute(pathname) ?? notFoundRoute;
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

      <div class="pt-6 flex items-center gap-3">
        <a class="btn btn-primary flex-1" href="mailto:${EMAIL}">Email me</a>
        ${renderThemeToggle()}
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

/* --------------------------- copy email to clipboard ---------------------- */

let copyToastTimer: ReturnType<typeof setTimeout> | undefined;

function showCopyToast(message: string): void {
  const existing = document.querySelector(".copy-toast");
  if (existing !== null) {
    existing.remove();
  }

  const toast = document.createElement("div");
  toast.className = "copy-toast";
  toast.textContent = message;
  document.body.appendChild(toast);

  requestAnimationFrame(() => {
    toast.classList.add("is-visible");
  });

  if (copyToastTimer !== undefined) {
    clearTimeout(copyToastTimer);
  }
  copyToastTimer = setTimeout(() => {
    toast.classList.remove("is-visible");
    setTimeout(() => toast.remove(), 300);
  }, 2200);
}

function copyEmailToClipboard(): void {
  navigator.clipboard
    .writeText(EMAIL)
    .then(() => showCopyToast("Email copied to clipboard"))
    .catch(() => showCopyToast("Could not copy — try manually"));
}

/* ----------------------------- konami easter egg -------------------------- */

const ARROW_KEYS: readonly string[] = [
  "ArrowUp",
  "ArrowDown",
  "ArrowLeft",
  "ArrowRight",
] as const;

const ARROW_SEQUENCE_LENGTH = 8;

let arrowSequence: string[] = generateArrowSequence();
let arrowIndex = 0;

function generateArrowSequence(): string[] {
  return Array.from({ length: ARROW_SEQUENCE_LENGTH }, () => {
    return (
      ARROW_KEYS[Math.floor(Math.random() * ARROW_KEYS.length)] ?? "ArrowUp"
    );
  });
}

function arrowSymbol(key: string): string {
  switch (key) {
    case "ArrowUp":
      return "↑";
    case "ArrowDown":
      return "↓";
    case "ArrowLeft":
      return "←";
    case "ArrowRight":
      return "→";
    default:
      return "";
  }
}

function handleArrowInput(input: string): void {
  if (!ARROW_KEYS.includes(input)) {
    return;
  }

  const expected = arrowSequence[arrowIndex] ?? "";
  if (input === expected) {
    arrowIndex++;
    if (arrowIndex === arrowSequence.length) {
      arrowIndex = 0;
      arrowSequence = generateArrowSequence();
      triggerConfetti();
    }
    return;
  }

  arrowIndex = input === arrowSequence[0] ? 1 : 0;
}

function handleKonami(event: KeyboardEvent): void {
  handleArrowInput(event.key);
}

/* --- swipe support for touch devices --- */

let touchStartX = 0;
let touchStartY = 0;
let touchActive = false;

function handleTouchStart(event: TouchEvent): void {
  if (event.touches.length !== 1) {
    touchActive = false;
    return;
  }
  touchStartX = event.touches[0]?.clientX ?? 0;
  touchStartY = event.touches[0]?.clientY ?? 0;
  touchActive = true;
}

function handleTouchEnd(event: TouchEvent): void {
  if (!touchActive) {
    return;
  }
  touchActive = false;

  const touch = event.changedTouches[0];
  if (touch === undefined) {
    return;
  }

  const dx = touch.clientX - touchStartX;
  const dy = touch.clientY - touchStartY;
  const absDx = Math.abs(dx);
  const absDy = Math.abs(dy);

  if (absDx < 30 && absDy < 30) {
    return;
  }

  let direction: string;
  if (absDx > absDy) {
    direction = dx > 0 ? "ArrowRight" : "ArrowLeft";
  } else {
    direction = dy > 0 ? "ArrowDown" : "ArrowUp";
  }

  handleArrowInput(direction);
}

function triggerConfetti(): void {
  const overlay = document.createElement("div");
  overlay.className = "konami-overlay";

  const colors: string[] = [
    "var(--color-accent)",
    "var(--color-foreground)",
    "var(--color-muted)",
  ];

  for (let i = 0; i < 80; i++) {
    const piece = document.createElement("div");
    piece.className = "konami-confetti";
    piece.style.left = `${Math.random() * 100}%`;
    piece.style.background = colors[i % colors.length] ?? colors[0] ?? "";
    piece.style.animationDuration = `${2 + Math.random() * 2}s`;
    piece.style.animationDelay = `${Math.random() * 0.6}s`;
    overlay.appendChild(piece);
  }

  document.body.appendChild(overlay);
  setTimeout(() => overlay.remove(), 5000);
}

/* --------------------------- console greeting ----------------------------- */

function printConsoleGreeting(): void {
  const accent = "#1588b2";
  const muted = "#29564e";
  const sequenceHint = arrowSequence.map(arrowSymbol).join(" ");
  console.log(
    "%cHey there, curious developer! 👋",
    `font-size: 16px; font-weight: bold; color: ${accent};`,
  );
  console.log(
    `%cPsst... enter this arrow sequence (keyboard or swipe): ${sequenceHint}`,
    `font-size: 13px; color: ${muted};`,
  );
}

function startApp(root: HTMLElement): void {
  const render = (): void => {
    const route = routeFromPath(window.location.pathname);

    if (route.page === "not-found") {
      document.title = "404 — Kacper Ficek";
    } else if (route.page === "about") {
      document.title = "Kacper Ficek — Portfolio";
    } else {
      document.title = `${route.label} — Kacper Ficek`;
    }

    const mainContent = document.getElementById("main-content");
    if (mainContent === null) {
      root.innerHTML = renderApp(route);
      const freshMain = document.getElementById("main-content");
      if (freshMain !== null) {
        freshMain.classList.add("page-enter");
      }
      return;
    }

    mainContent.innerHTML = route.render();
    mainContent.classList.remove("page-enter");
    void mainContent.offsetWidth;
    mainContent.classList.add("page-enter");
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

    const themeButton = target.closest<HTMLElement>("[data-theme-toggle]");
    if (themeButton !== null) {
      event.preventDefault();
      toggleTheme();
      return;
    }

    const copyButton = target.closest<HTMLElement>("[data-copy-email]");
    if (copyButton !== null) {
      event.preventDefault();
      copyEmailToClipboard();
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

  window.addEventListener("keydown", handleKonami);
  window.addEventListener("touchstart", handleTouchStart, { passive: true });
  window.addEventListener("touchend", handleTouchEnd, { passive: true });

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
printConsoleGreeting();
