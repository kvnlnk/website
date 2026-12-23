import { globSync } from 'node:fs';
import { test, expect } from './fixtures';

// Read when the test runs, i.e. after the web server command has built the site
const builtPages = () =>
	globSync('**/*.html', { cwd: 'dist' })
		.filter((file) => file !== '404.html')
		.map((file) => '/' + file.replace(/(index)?\.html$/, ''));

test('every page loads without errors or broken images', async ({ page }) => {
	const paths = builtPages();
	expect(paths).toContain('/');

	for (const path of paths) {
		await test.step(path, async () => {
			const response = await page.goto(path);
			expect(response?.status()).toBe(200);
			await expect(page).toHaveTitle(/\S/);

			for (const img of await page.locator('img').all()) {
				// Images are lazy loaded
				await img.scrollIntoViewIfNeeded();
				await expect(img).toHaveJSProperty('complete', true);
				await expect(img, 'broken image').not.toHaveJSProperty('naturalWidth', 0);
			}
			await page.waitForLoadState('networkidle');
		});
	}
});
