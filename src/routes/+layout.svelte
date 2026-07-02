<script>
	import '../app.css';
	import '@fontsource/vt323';
	import '@fontsource/ibm-plex-mono/400.css';
	import '@fontsource/ibm-plex-mono/600.css';
	import Header from '$lib/components/layout/header.svelte';
	import Footer from '$lib/components/layout/footer.svelte';

	import { injectAnalytics } from '@vercel/analytics/sveltekit';
	injectAnalytics({ mode: 'production' });
</script>

<svelte:head>
	<title>Kevin Lingk — Software Developer</title>
	<meta
		name="description"
		content="Portfolio of Kevin Lingk, software developer — projects, open source and contact."
	/>
	<meta name="theme-color" content="#0a0e0a" />
</svelte:head>

<!-- Scanlines + vignette overlay -->
<div class="crt-overlay" aria-hidden="true"></div>

<div class="grid min-h-svh grid-rows-[auto_1fr_auto]">
	<!-- Header -->
	<header class="sticky top-0 z-30 border-b border-crt-border bg-crt-bg">
		<Header />
	</header>

	<!-- Main: min-w-0 stops the carousel's content width from widening the grid column -->
	<main class="w-full min-w-0">
		<slot />
	</main>

	<!-- Footer -->
	<footer class="border-t border-crt-border bg-crt-bg">
		<Footer />
	</footer>
</div>
