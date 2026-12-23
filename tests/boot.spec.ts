import { test, expect } from './fixtures';
import type { Page } from '@playwright/test';

test.use({ contextOptions: { reducedMotion: 'no-preference' } });

// With the clock paused the sequence cannot finish by itself
test.beforeEach(async ({ page }) => {
	await page.clock.install({ time: 0 });
	await page.clock.pauseAt(1000);
	await page.goto('/');
	await expect(bootScreen(page)).toBeVisible();
	await expect(page.locator('#page-content')).toHaveCSS('opacity', '0');
});

const bootScreen = (page: Page) => page.getByText('press any key to skip');

async function expectContent(page: Page) {
	await expect(bootScreen(page)).toBeHidden();
	await expect(page.locator('#page-content')).toHaveCSS('opacity', '1');
}

const skips = {
	'a key press': (page: Page) => page.keyboard.press('Space'),
	'a click': (page: Page) => bootScreen(page).click()
};

for (const [name, skip] of Object.entries(skips)) {
	test(`can be skipped with ${name} and stays away for the session`, async ({ page }) => {
		await skip(page);
		await page.clock.runFor(300); // fade-out
		await expectContent(page);

		await page.reload();
		await expectContent(page);
	});
}

test('finishes by itself', async ({ page }) => {
	await page.clock.runFor(10_000);
	await expectContent(page);
});
