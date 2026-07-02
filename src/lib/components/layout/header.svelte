<script>
	let menuOpen = $state(false);

	const LINKS = [
		{ href: '#home', label: 'home' },
		{ href: '#projects', label: 'projects' },
		{ href: '#github', label: 'github' },
		{ href: '#contact', label: 'contact' }
	];
</script>

<div class="mx-auto flex h-14 w-full max-w-6xl items-center justify-between px-4">
	<a href="#home" class="glow font-display text-2xl text-crt-green">kevin@lingk:~$</a>

	<!-- Desktop Nav -->
	<nav class="hidden items-center gap-1 md:flex">
		{#each LINKS as { href, label } (href)}
			<a
				{href}
				class="px-3 py-1 text-crt-dim transition-colors hover:bg-crt-green hover:text-crt-bg"
				>[{label}]</a
			>
		{/each}
	</nav>

	<!-- Hamburger (Mobile) -->
	<button
		class="px-2 py-1 text-lg text-crt-green transition-colors hover:bg-crt-green hover:text-crt-bg md:hidden"
		onclick={() => (menuOpen = !menuOpen)}
		aria-label={menuOpen ? 'Close menu' : 'Open menu'}
	>
		{menuOpen ? '[x]' : '[≡]'}
	</button>
</div>

<!-- Mobile Nav Overlay -->
{#if menuOpen}
	<!-- svelte-ignore a11y_click_events_have_key_events -->
	<!-- svelte-ignore a11y_no_static_element_interactions -->
	<div
		class="fixed inset-0 z-50 flex flex-col items-center justify-center gap-8 bg-crt-bg/95 md:hidden"
		onclick={() => (menuOpen = false)}
	>
		<button
			class="absolute top-4 right-4 px-2 py-1 text-lg text-crt-green hover:bg-crt-green hover:text-crt-bg"
			onclick={() => (menuOpen = false)}
			aria-label="Close menu"
		>
			[x]
		</button>
		{#each LINKS as { href, label } (href)}
			<a
				{href}
				class="px-3 py-1 text-2xl text-crt-dim transition-colors hover:bg-crt-green hover:text-crt-bg"
				onclick={() => (menuOpen = false)}>[{label}]</a
			>
		{/each}
	</div>
{/if}
