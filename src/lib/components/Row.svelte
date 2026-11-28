<script lang="ts">
let {
	title,
	description,
	href,
	split = false,
	icon = 'window'
}: {
	title: string;
	description: string;
	href?: string;
	split?: boolean;
	icon?: 'window' | 'award' | 'terminal' | 'code';
} = $props();
</script>

{#snippet details()}
	<span
		class="row-icon grid size-10 place-items-center rounded-[0.625rem]"
		aria-hidden="true"
	>
		<svg
			aria-hidden="true"
			width="19"
			height="19"
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			stroke-width="1.6"
			stroke-linecap="round"
			stroke-linejoin="round"
		>
			{#if icon === 'award'}
				<circle cx="12" cy="8" r="6" />
				<path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" />
			{:else if icon === 'terminal'}
				<rect x="3" y="5" width="18" height="14" rx="2" />
				<path d="m7 10 3 2.5L7 15m5 0h4" />
			{:else if icon === 'code'}
				<rect x="3" y="5" width="18" height="14" rx="2" />
				<path d="m10 10-2 2 2 2m4-4 2 2-2 2" />
			{:else}
				<rect x="3" y="5" width="18" height="14" rx="2" />
				<path d={split ? 'M3 9h18m-11 0v10' : 'M3 9h18'} />
			{/if}
		</svg>
	</span>
	<span class="grid text-sm/relaxed">
		<strong class="text-[0.9375rem] font-semibold">{title}</strong>
		<span class="row-description">{description}</span>
	</span>
{/snippet}

<li class="row-item">
	{#if href}
		<a class="row row-link rounded-md" {href}>
			{@render details()}
			<svg
				class="row-arrow"
				width="16"
				height="16"
				viewBox="0 0 24 24"
				fill="none"
				stroke="currentColor"
				stroke-width="1.6"
				stroke-linecap="round"
				stroke-linejoin="round"
				aria-hidden="true"
			>
				<path d="M7 17 17 7M7 7h10v10" />
			</svg>
		</a>
	{:else}
		<div class="row">{@render details()}</div>
	{/if}
</li>
