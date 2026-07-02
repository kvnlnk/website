<script>
	import BootSequence from '$lib/components/ui/bootSequence.svelte';
	import Landing from '$lib/components/sections/landing.svelte';
	import Projects from '$lib/components/sections/projects.svelte';
	import GitHub from '$lib/components/sections/github.svelte';
	import Contact from '$lib/components/sections/contact.svelte';

	let booted = $state(false);
</script>

<BootSequence ondone={() => (booted = true)} />

<div class={booted ? 'animate-crt-on' : 'opacity-0'}>
	<Landing />
	<Projects />
	<GitHub />
	<Contact />
</div>
