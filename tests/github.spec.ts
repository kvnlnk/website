import { test, expect, GITHUB_API, json } from './fixtures';
import type { Page } from '@playwright/test';

const stat = (page: Page, name: string) => page.locator(`[data-stat="${name}"]`);

test('profile button opens the GitHub profile in a new tab', async ({ page }) => {
	await page.goto('/');
	const button = page.locator('#github').getByRole('link', { name: /github/i });
	await expect(button).toHaveAttribute('href', 'https://github.com/kvnlnk');
	await expect(button).toHaveAttribute('target', '_blank');
	await expect(button).toHaveAttribute('rel', /\bnoopener\b/);
});

test('shows stats from the GitHub API', async ({ page }) => {
	await page.goto('/');
	await expect(stat(page, 'repos')).toHaveText('3+');
	await expect(stat(page, 'stars')).toHaveText('5');
	await expect(stat(page, 'followers')).toHaveText('42');
	await expect(stat(page, 'commits')).toHaveText('1,234+');
});

test.describe('when the GitHub API is rate-limited', () => {
	test.use({
		allowedProblems: [/status of 403 .*\(https:\/\/api\.github\.com\//]
	});

	test('falls back to placeholder numbers', async ({ page }) => {
		await page.route(GITHUB_API, (route) => route.fulfill(json({}, 403)));
		await page.goto('/');
		const stats = page.locator('[data-stat]');
		await expect(stats).toHaveText([/^\d/, /^\d/, /^\d/, /^\d/]);
		await expect(stat(page, 'followers')).not.toHaveText('42');
	});

	test('keeps the other stats if only the commit search fails', async ({ page }) => {
		await page.route('https://api.github.com/search/**', (route) => route.fulfill(json({}, 403)));
		await page.goto('/');
		await expect(stat(page, 'commits')).toHaveText(/^\d/);
		await expect(stat(page, 'commits')).not.toHaveText('1,234+');
		await expect(stat(page, 'followers')).toHaveText('42');
	});
});
