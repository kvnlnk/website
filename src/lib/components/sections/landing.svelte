<script>
	import { NAME, ROLE, TAGLINE } from '$lib/config.js';
</script>

<section id="home" class="flex min-h-[calc(100svh-3.5rem)] items-center px-4">
	<div class="mx-auto w-full max-w-6xl py-16">
		<p class="text-sm text-crt-faint sm:text-base">
			kevin@lingk:~$ <span
				class="type-line text-crt-dim"
				style="--type-width: 6ch; --type-steps: 6; --type-dur: 0.6s; --type-delay: 0.4s;"
				>whoami</span
			>
		</p>

		<h1
			class="glow cursor-block mt-4 font-display text-6xl leading-none text-crt-green sm:text-7xl md:text-8xl"
		>
			{NAME}
		</h1>

		<p class="mt-3 text-xl text-crt-dim sm:text-2xl">{ROLE}</p>
		<p class="mt-1 text-sm text-crt-amber sm:text-base">&gt; {TAGLINE}</p>

		<p class="mt-8 max-w-md text-sm sm:text-base">
			I enjoy developing applications and creating solutions that are efficient, user-friendly, and
			maintainable.
		</p>

		<div class="mt-10 flex flex-wrap gap-4">
			<a href="#projects" class="btn-invert">[ ./projects ]</a>
			<a href="#github" class="btn-invert">[ ./github ]</a>
		</div>
	</div>
</section>
