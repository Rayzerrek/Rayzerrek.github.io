<script lang="ts">
import Row from '#lib/components/Row.svelte';
</script>

<svelte:head>
	<title>Kacper Ficek - Achievements</title>
	<meta
		name="description"
		content="Achievements and competition awards by Kacper Ficek."
	>
</svelte:head>

<section class="intro" aria-labelledby="page-title">
	<h1 id="page-title">Achievements</h1>
	<p>Competitions and awards.</p>
	<ul class="mt-8" role="list">
		<Row
			title="Złota Apka 2026 — 3rd Place"
			description="3rd place in the national programming competition for Recurs."
			href="https://zlotaapka.pl/#/past-editions?year=2026"
			icon="award"
		/>
		<Row
			title="Primus Inter Pares 2026 — 3rd Place"
			description="3rd place out of 100+ teams at the national IT student competition finals in Gdańsk, awarded direct admission to Gdańsk University of Technology."
			href="https://zs.ketrzyn.pl/aktualnosci/mamy-iii-miejsce/"
			icon="award"
		/>
		<Row
			title="Aplikacja Edukacyjna 2025 — 2nd Place"
			description="2nd place in the school programming competition for building an educational application at Zespół Szkół im. Marii Curie-Skłodowskiej in Kętrzyn."
			href="https://zs.ketrzyn.pl/projekty/sprawozdanie-z-konkursu-aplikacja-edukacyjna-2025%f0%9f%92%bb%f0%9f%96%a5/"
			icon="award"
		/>
	</ul>
</section>
