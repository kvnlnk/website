import { globSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { parse } from 'yaml';
import { test, expect } from './fixtures';

interface Project {
	title: string;
	link: string;
	order?: number;
	draft?: boolean;
}

const DIR = 'src/content/projects';

const entries = globSync('**/*.md', { cwd: DIR }).map((file): Project => {
	const [, frontmatter] = readFileSync(join(DIR, file), 'utf8').split(/^---\s*$/m);
	return parse(frontmatter);
});
const published = entries.filter(({ draft }) => !draft);

test('renders exactly the published projects, in order', async ({ page }) => {
	expect(published.length).toBeGreaterThan(0);
	await page.goto('/');

	const cards = page.locator('#projects').getByRole('link');
	await expect(cards).toHaveCount(published.length);

	const orders: number[] = [];
	for (const card of await cards.all()) {
		const href = await card.getAttribute('href');
		const heading = await card.getByRole('heading').innerText();
		const project = published.find(({ link, title }) => link === href && heading.endsWith(title));
		expect(project, `no published project for card "${heading}" (${href})`).toBeDefined();
		orders.push(project!.order ?? Infinity);
	}
	// Projects sharing an order may appear in any sequence
	expect(orders).toEqual(orders.toSorted((a, b) => (a === b ? 0 : a - b)));
});

for (const { title, link } of published) {
	test(`"${title}" has a safe link and a preview image`, async ({ page }) => {
		expect(link).toMatch(/^https:\/\//);
		expect(URL.canParse(link)).toBe(true);
		await page.goto('/');

		const card = page
			.locator('#projects')
			.getByRole('link')
			.filter({ has: page.getByRole('heading', { name: title }) })
			.and(page.locator(`a[href=${JSON.stringify(link)}]`));
		await expect(card).toHaveAttribute('target', '_blank');
		await expect(card).toHaveAttribute('rel', /\bnoopener\b/);

		const image = card.getByRole('img');
		await image.scrollIntoViewIfNeeded();
		await expect(image).toBeInViewport();
		await expect(image).toHaveJSProperty('complete', true);
		await expect(image).not.toHaveJSProperty('naturalWidth', 0);
	});
}
