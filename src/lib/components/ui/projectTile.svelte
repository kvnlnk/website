<script>
	let { title, description, link, imgSrc, tags = [], index = 0 } = $props();

	const id = String(index + 1).padStart(2, '0');
</script>

<a
	target="_blank"
	href={link}
	class="tile group flex w-[85vw] max-w-sm shrink-0 snap-start flex-col border border-crt-border bg-crt-panel transition-colors hover:border-crt-green sm:w-96"
>
	<header class="flex items-center justify-between border-b border-crt-border px-3 py-2 text-xs">
		<h3 class="text-crt-green">▸ {id} ─ {title}</h3>
		<span class="text-crt-faint" aria-hidden="true">─ □ ✕</span>
	</header>

	<div class="border-b border-crt-border">
		<img
			src={imgSrc}
			class="crt-img aspect-[21/9] w-full object-cover"
			alt="{title} preview"
			loading="lazy"
		/>
	</div>

	<article class="flex-1 p-4">
		<p class="text-sm">{description}</p>
	</article>

	<footer
		class="flex flex-wrap gap-x-3 gap-y-1 border-t border-crt-border p-4 pt-3 text-xs text-crt-faint"
	>
		{#each tags as tag (tag)}
			<span class="transition-colors group-hover:text-crt-dim">[{tag}]</span>
		{/each}
	</footer>
</a>

<style>
	/* Phosphor-tinted until hover, then the original brand colors "power on" */
	.crt-img {
		filter: grayscale(1) sepia(1) hue-rotate(65deg) saturate(2.2) brightness(0.9);
		opacity: 0.85;
		transition:
			filter 0.3s ease,
			opacity 0.3s ease;
	}

	.tile:hover .crt-img {
		filter: none;
		opacity: 1;
	}

	.tile:hover {
		box-shadow: 0 0 24px rgb(51 255 102 / 0.15);
	}
</style>
