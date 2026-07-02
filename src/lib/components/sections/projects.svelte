<script>
	import ProjectTile from '../ui/projectTile.svelte';
	import { PROJECTS } from '$lib/config';

	let scroller = $state(null);

	function scrollByDir(dir) {
		if (!scroller) return;
		const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		scroller.scrollBy({
			left: dir * scroller.clientWidth * 0.8,
			behavior: reduced ? 'auto' : 'smooth'
		});
	}
</script>

<section id="projects" class="border-t border-crt-border py-16">
	<div class="mx-auto flex w-full max-w-6xl items-end justify-between gap-4 px-4">
		<div>
			<h2 class="glow font-display text-4xl text-crt-green sm:text-5xl">$ ls ./projects</h2>
			<p class="mt-2 text-sm text-crt-faint">{PROJECTS.length} entries ── scroll ──›</p>
		</div>
		<div class="hidden gap-2 md:flex">
			<button
				class="btn-invert px-3 py-1"
				onclick={() => scrollByDir(-1)}
				aria-label="Scroll projects left">‹</button
			>
			<button
				class="btn-invert px-3 py-1"
				onclick={() => scrollByDir(1)}
				aria-label="Scroll projects right">›</button
			>
		</div>
	</div>

	<!-- Horizontal snap carousel; padding keeps first card aligned with the container above -->
	<div
		bind:this={scroller}
		class="mt-8 flex snap-x snap-mandatory scroll-px-[max(1rem,calc((100%-72rem)/2+1rem))] gap-5 overflow-x-auto overscroll-x-contain px-[max(1rem,calc((100%-72rem)/2+1rem))] pb-5"
	>
		{#each PROJECTS as project, i (project.title)}
			<ProjectTile {...project} index={i} />
		{/each}
	</div>
</section>
