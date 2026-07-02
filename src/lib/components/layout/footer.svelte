<script>
	import { SOCIAL_LINKS } from '$lib/config.js';
	let year = new Date().getFullYear();
</script>

<div class="mx-auto flex w-full max-w-6xl flex-col items-center gap-3 px-4 py-6 text-sm">
	<div class="flex flex-row gap-2">
		{#each SOCIAL_LINKS as { name, url } (name)}
			<a
				target="_blank"
				href={url}
				class="px-2 py-1 text-crt-dim transition-colors hover:bg-crt-green hover:text-crt-bg"
				>[{name.toLowerCase()}]</a
			>
		{/each}
	</div>
	<p class="text-center text-crt-faint">
		© {year} kvnlnk ── fueled by coffee ── exit 0
	</p>
</div>
