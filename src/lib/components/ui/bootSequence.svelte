<script>
	import { onMount } from 'svelte';

	let { ondone } = $props();

	const LINES = [
		'KVNLNK BIOS v2.6.1',
		'PHOSPHOR DISPLAY ........ OK',
		'MEMORY TEST: 640K ....... OK',
		'MOUNTING /projects ...... OK',
		'BREWING COFFEE .......... OK',
		'BOOTING PORTFOLIO.SYS'
	];

	let visible = $state(false);
	let shown = $state(0);
	let fading = $state(false);
	let timer;

	onMount(() => {
		const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		if (sessionStorage.getItem('crt-booted') || reduced) {
			ondone?.();
			return;
		}
		visible = true;
		timer = setInterval(() => {
			shown += 1;
			if (shown >= LINES.length) {
				clearInterval(timer);
				setTimeout(finish, 400);
			}
		}, 300);
		return () => clearInterval(timer);
	});

	function finish() {
		if (fading) return;
		fading = true;
		clearInterval(timer);
		sessionStorage.setItem('crt-booted', '1');
		setTimeout(() => {
			visible = false;
			ondone?.();
		}, 250);
	}
</script>

<svelte:window onkeydown={() => visible && finish()} />

{#if visible}
	<!-- svelte-ignore a11y_click_events_have_key_events -->
	<!-- svelte-ignore a11y_no_static_element_interactions -->
	<div
		class="fixed inset-0 z-40 flex flex-col justify-between bg-crt-bg p-6 transition-opacity duration-200 {fading
			? 'opacity-0'
			: 'opacity-100'}"
		onclick={finish}
	>
		<div class="text-sm sm:text-base">
			{#each LINES.slice(0, shown) as line (line)}
				<p class="text-crt-green">{line}</p>
			{/each}
			<p class="cursor-block"></p>
		</div>
		<p class="text-xs text-crt-faint">press any key to skip_</p>
	</div>
{/if}
