<script lang="ts">
import Row from '#lib/components/Row.svelte';
import { github } from '#lib/site.js';
</script>

<svelte:head>
	<title>Kacper Ficek - Projects</title>
	<meta name="description" content="Projects by Kacper Ficek.">
</svelte:head>

<section class="intro" aria-labelledby="page-title">
	<h1 id="page-title">Projects</h1>
	<p>A few things I’ve made.</p>
	<ul class="mt-8" role="list">
		<Row
			title="Vex"
			description="Native Windows terminal with tabs, split panes, and WSL support, built in Zig and D3D12."
			href={`${github}/Vex`}
			icon="terminal"
		/>
		<Row
			title="Sweep"
			description="Native Windows code editor in Zig and C++ with LSP, GPU rendering, and an embedded terminal."
			href={`${github}/Sweep`}
			icon="code"
		/>
		<Row
			title="This site"
			description="Rayzerrek.github.io"
			href={`${github}/Rayzerrek.github.io`}
		/>
		<Row
			title="GitHub"
			description="Browse the rest of my public repositories."
			href={github}
			split
		/>
	</ul>
</section>
