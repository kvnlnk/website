<script>
	import { GITHUB, GITHUB_USERNAME } from '$lib/config.js';
	import { onMount } from 'svelte';

	let repos = $state(0);
	let stars = $state(0);
	let totalCommits = $state(0);
	let followers = $state(0);
	let loading = $state(true);

	onMount(async () => {
		// Cache per session to dodge GitHub rate limits
		const cached = sessionStorage.getItem('gh-stats');
		if (cached) {
			({ repos, stars, totalCommits, followers } = JSON.parse(cached));
			loading = false;
			return;
		}

		try {
			// Fetch user info
			const userRes = await fetch(`https://api.github.com/users/${GITHUB_USERNAME}`);
			const userData = await userRes.json();
			followers = userData.followers ?? 0;
			repos = userData.public_repos ?? 0;

			// Fetch repos to calculate stars
			const reposRes = await fetch(
				`https://api.github.com/users/${GITHUB_USERNAME}/repos?per_page=100&sort=updated`
			);
			const reposData = await reposRes.json();
			if (Array.isArray(reposData)) {
				repos = reposData.length;
				stars = reposData.reduce((sum, r) => sum + (r.stargazers_count || 0), 0);
			}

			// Estimate commits via GitHub search
			const commitRes = await fetch(
				`https://api.github.com/search/commits?q=author:${GITHUB_USERNAME}&per_page=1`
			);
			if (commitRes.ok) {
				const commitData = await commitRes.json();
				totalCommits = commitData.total_count ?? 500;
			}

			sessionStorage.setItem('gh-stats', JSON.stringify({ repos, stars, totalCommits, followers }));
		} catch {
			// Fallback to static values on rate limit
			repos = 12;
			stars = 0;
			followers = 1;
			totalCommits = 500;
		} finally {
			loading = false;
		}
	});
</script>

<section id="github" class="border-t border-crt-border py-16">
	<div class="mx-auto w-full max-w-4xl px-4">
		<h2 class="glow font-display text-4xl text-crt-green sm:text-5xl">
			$ gh stats {GITHUB_USERNAME}
		</h2>
		<p class="mt-3 max-w-xl text-sm sm:text-base">
			All my open-source projects, contributions and experiments live on GitHub. Feel free to
			explore and let's build something together.
		</p>

		<!-- Stats -->
		<div class="mt-8 grid grid-cols-2 gap-px border border-crt-border bg-crt-border sm:grid-cols-4">
			{#each [{ label: 'repos', value: `${repos}+` }, { label: 'commits', value: `${totalCommits.toLocaleString()}+` }, { label: 'stars', value: `${stars}` }, { label: 'followers', value: `${followers}` }] as stat (stat.label)}
				<div class="flex flex-col items-center gap-1 bg-crt-bg p-5">
					<p class="font-display text-4xl text-crt-green sm:text-5xl">
						{#if loading}
							<span class="animate-pulse text-crt-faint">▒▒</span>
						{:else}
							{stat.value}
						{/if}
					</p>
					<p class="text-xs text-crt-faint">{stat.label}</p>
				</div>
			{/each}
		</div>

		<!-- Button -->
		<div class="mt-8">
			<a target="_blank" href={GITHUB} class="btn-invert">[ view github profile → ]</a>
		</div>
	</div>
</section>
