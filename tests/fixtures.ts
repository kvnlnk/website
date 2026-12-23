import { test as base, expect, type BrowserContext } from '@playwright/test';

export const GITHUB_API = 'https://api.github.com/**';

/** Answers cross-origin requests; the page needs the CORS header to read them. */
export const json = (body: unknown, status = 200) => ({
	status,
	json: body,
	headers: { 'access-control-allow-origin': '*' }
});

export async function mockGitHub(context: BrowserContext) {
	await context.route(GITHUB_API, (route) => {
		const { pathname } = new URL(route.request().url());
		if (pathname.startsWith('/search/commits')) return route.fulfill(json({ total_count: 1234 }));
		if (pathname.endsWith('/repos'))
			return route.fulfill(json([{ stargazers_count: 2 }, { stargazers_count: 3 }, {}]));
		return route.fulfill(json({ public_repos: 3, followers: 42 }));
	});
}

interface Fixtures {
	/** Problems a test provokes on purpose, matched against "<message> (<url>)" */
	allowedProblems: RegExp[];
	guard: void;
}

/**
 * Every test runs without external network and fails on uncaught errors, console errors,
 * failed same-origin requests and requests to hosts it did not mock.
 */
export const test = base.extend<Fixtures>({
	allowedProblems: [[], { option: true }],
	guard: [
		async ({ context, baseURL, allowedProblems }, use) => {
			const problems: string[] = [];
			const isLocal = (url: string) => new URL(url).origin === baseURL;

			await context.route('**/*', (route) => {
				const url = route.request().url();
				if (isLocal(url)) return route.continue();
				problems.push(`unmocked external request (${url})`);
				return route.abort();
			});
			// Only exists on Vercel
			await context.route('/_vercel/insights/script.js', (route) =>
				route.fulfill({ contentType: 'text/javascript', body: '' })
			);
			await mockGitHub(context);

			context.on('weberror', (e) => problems.push(`uncaught ${e.error()} (${e.page()?.url()})`));
			context.on('console', (msg) => {
				if (msg.type() === 'error') problems.push(`${msg.text()} (${msg.location().url})`);
			});
			context.on('response', (res) => {
				if (isLocal(res.url()) && res.status() >= 400)
					problems.push(`HTTP ${res.status()} (${res.url()})`);
			});
			context.on('requestfailed', (req) => {
				const reason = req.failure()?.errorText;
				// Aborted means the page navigated away mid-request
				if (isLocal(req.url()) && reason !== 'net::ERR_ABORTED')
					problems.push(`${reason} (${req.url()})`);
			});

			await use();

			const unexpected = problems.filter((p) => !allowedProblems.some((re) => re.test(p)));
			expect(unexpected, 'page problems').toEqual([]);
		},
		{ auto: true }
	]
});

export { expect };
