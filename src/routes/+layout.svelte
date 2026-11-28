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
		<p>© {new Date().getUTCFullYear()} Kacper Ficek</p>
		<div class="flex flex-wrap items-center gap-x-4">
			<a class="quiet-link" href={github}>GitHub</a>
		</div>
	</footer>
</div>
