<script lang="ts">
import { email } from '#lib/site.js';
</script>

<svelte:head>
	<title>Kacper Ficek</title>
	<meta name="description" content="Kacper Ficek">
</svelte:head>

<section class="intro" aria-labelledby="page-title">
	<h1 id="page-title">Hi, I’m Kacper Ficek.</h1>
	<p>
		I build native Windows tools, CLIs, and web apps — mostly in <br>
		Zig and TypeScript.
	</p>
	<p>
		Have something in mind? Email me at
		<span class="relative inline-flex max-w-full items-center" data-email>
			<a
				class="min-w-0 wrap-anywhere text-(--accent) underline decoration-current/55 underline-offset-3 hover:decoration-current"
				href="mailto:{email}"
				>{email}</a
			>
			<button
				class="grid size-6 shrink-0 place-items-center rounded-sm text-(--muted) enabled:cursor-pointer enabled:hover:text-(--ink) enabled:active:text-(--accent) pointer-coarse:size-8"
				type="button"
				aria-label="Copy email address"
				title="Copy email address"
				disabled
			>
				<svg
					width="13"
					height="13"
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					stroke-width="1.6"
					stroke-linecap="round"
					stroke-linejoin="round"
					aria-hidden="true"
				>
					<rect x="8" y="8" width="12" height="12" rx="2" />
					<path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" />
				</svg>
			</button>
			<span
				class="absolute inset-e-0 top-full mt-0.5 rounded-sm border-(--line) text-xs whitespace-nowrap text-(--ink) not-empty:border not-empty:bg-(--paper) not-empty:px-2 not-empty:py-0.5"
				role="status"
			></span>
		</span>
	</p>
</section>
