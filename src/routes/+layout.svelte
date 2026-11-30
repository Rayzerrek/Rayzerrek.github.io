<script lang="ts">
import { github, navigation } from '#lib/site.js';
import { page } from '$app/state';
import type { LayoutProps } from './$types';
import './layout.css';

let { children }: LayoutProps = $props();
</script>

<div class="site mx-auto max-w-3xl">
	<header
		class="site-header flex flex-wrap items-center justify-between gap-x-6 gap-y-3"
	>
		<nav
			class="flex flex-wrap gap-x-4.5 gap-y-0.5"
			aria-label="Main navigation"
		>
			{#each navigation as { href, label } (href)}
				<a
					class="inline-flex min-h-11 items-center rounded-sm text-sm font-[550] text-(--muted) decoration-1 underline-offset-4 hover:text-(--ink) hover:underline aria-[current=page]:text-(--ink) aria-[current=page]:underline"
					{href}
					aria-current={page.url.pathname === href ? 'page' : undefined}
				>
					{label}
				</a>
			{/each}
		</nav>
	</header>

	<main id="main-content">
		{@render children()}
	</main>

	<footer
		class="site-footer flex flex-wrap items-center justify-between gap-x-4 text-sm"
	>
		<p>{new Date().getUTCFullYear()} Kacper Ficek</p>
		<div class="flex flex-wrap items-center gap-x-4">
			<a class="quiet-link gap-1.5" href={github}>
				<svg
					class="size-4 shrink-0"
					viewBox="0 0 16 16"
					fill="currentColor"
					aria-hidden="true"
				>
					<path
						d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82a7.65 7.65 0 0 1 4 0c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0 0 16 8c0-4.42-3.58-8-8-8Z"
					/>
				</svg>
				GitHub
			</a>
		</div>
	</footer>
</div>
