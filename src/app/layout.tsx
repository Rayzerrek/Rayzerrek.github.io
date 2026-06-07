import type { Metadata } from "next";
import { Geist, Geist_Mono, Newsreader } from "next/font/google";
import Link from "next/link";
import { GithubLogoIcon } from "@phosphor-icons/react/dist/ssr/GithubLogo";
import { LinkedinLogoIcon } from "@phosphor-icons/react/dist/ssr/LinkedinLogo";
import { Button } from "@/components/ui/button";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
});

const navItems = [
  { href: "/", label: "Home" },
  { href: "/projects", label: "Projects" },
  { href: "/achievements", label: "Achievements" },
];

const socialLinks = [
  {
    href: "https://github.com/placeholder",
    label: "GitHub",
    icon: <GithubLogoIcon size={19} weight="fill" aria-hidden="true" />,
  },
  {
    href: "https://www.linkedin.com/in/placeholder",
    label: "LinkedIn",
    icon: <LinkedinLogoIcon size={19} weight="fill" aria-hidden="true" />,
  },
];

export const metadata: Metadata = {
  title: "Kacper — Portfolio",
  description: "Minimal portfolio for Kacper.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${newsreader.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-[var(--background)] text-[var(--foreground)]">
        <div className="min-h-dvh overflow-hidden bg-[radial-gradient(circle_at_82%_12%,rgba(243,128,32,0.16),transparent_24rem),linear-gradient(180deg,#090806_0%,#0d0b09_100%)]">
          <div className="pointer-events-none fixed inset-0 z-0 bg-[linear-gradient(rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:72px_72px] [mask-image:linear-gradient(to_bottom,black,transparent_78%)]" />
          <div className="relative z-10 mx-auto flex min-h-dvh w-full max-w-6xl flex-col px-5 sm:px-8">
            <header className="flex items-center justify-between border-b border-white/10 py-6">
              <Link href="/" className="group flex items-center gap-3" aria-label="Kacper home">
                <span className="grid size-8 place-items-center border border-white/12 bg-white/[0.03] text-sm font-semibold text-[var(--cloudflare)] transition-colors group-hover:border-[var(--cloudflare)]">
                  K
                </span>
                <span className="text-sm font-medium tracking-[0.18em] text-[var(--muted)] uppercase">
                  Kacper
                </span>
              </Link>
              <nav
                aria-label="Main navigation"
                className="flex items-center gap-1 text-sm text-[var(--muted)]"
              >
                {navItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="px-3 py-2 transition-colors hover:text-[var(--foreground)]"
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
            </header>
            <main className="flex-1">{children}</main>
            <footer className="border-t border-white/10 py-8">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-3">
                  {socialLinks.map((link) => (
                    <Button
                      key={link.href}
                      nativeButton={false}
                      render={
                        <a
                          href={link.href}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={link.label}
                        />
                      }
                      size="icon-lg"
                      variant="outline"
                      className="size-10 rounded-none border-white/10 bg-white/[0.03] text-[var(--muted)] hover:border-[var(--cloudflare)] hover:bg-white/[0.03] hover:text-[var(--foreground)] active:translate-y-0"
                    >
                      {link.icon}
                    </Button>
                  ))}
                </div>
                <p className="font-mono text-xs tracking-[0.12em] text-[var(--muted)] uppercase">
                  © 2026 Kacper. All rights reserved.
                </p>
              </div>
            </footer>
          </div>
        </div>
      </body>
    </html>
  );
}
