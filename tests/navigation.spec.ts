import { NAV_LINKS } from '../src/data/site';
import { test, expect } from './fixtures';
import type { Page } from '@playwright/test';

/** Scrolls to the far end of the page so that the target has to be scrolled to. */
async function moveAwayFrom(page: Page, href: string) {
	const heading = page.locator(href).getByRole('heading').first();
	await page.evaluate(
		(toEnd) => window.scrollTo(0, toEnd ? document.body.scrollHeight : 0),
		href === NAV_LINKS[0].href
	);
	await expect(heading).not.toBeInViewport();
}

async function expectSection(page: Page, href: string) {
	expect(new URL(page.url()).hash).toBe(href);
	await expect(page.locator(href).getByRole('heading').first()).toBeInViewport({ ratio: 1 });
}

test('every in-page link points to an existing section', async ({ page }) => {
	await page.goto('/');
	const hrefs = await page
		.locator('a[href^="#"]')
		.evaluateAll((links) => [...new Set(links.map((a) => a.getAttribute('href')!))]);

	expect(hrefs.length).toBeGreaterThan(0);
	for (const href of hrefs) await expect(page.locator(href), href).toHaveCount(1);
});

test.describe('desktop nav', () => {
	test('lists all sections', async ({ page }) => {
		await page.goto('/');
		expect(NAV_LINKS.length).toBeGreaterThan(0);
		await expect(page.getByRole('navigation').getByRole('link')).toHaveCount(NAV_LINKS.length);
	});

	for (const { href, label } of NAV_LINKS) {
		test(`"${label}" scrolls to its section`, async ({ page }) => {
			await page.goto('/');
			await moveAwayFrom(page, href);
			await page.getByRole('navigation').getByRole('link', { name: label }).click();
			await expectSection(page, href);
		});
	}
});

test.describe('mobile menu', () => {
	test.use({ viewport: { width: 390, height: 844 } });

	async function openMenu(page: Page) {
		const button = page.getByRole('button', { name: 'Open menu' });
		const menu = page.locator(`#${await button.getAttribute('aria-controls')}`);
		await expect(menu).toBeHidden();
		await button.click();
		await expect(menu).toBeVisible();
		await expect(button).toHaveAttribute('aria-expanded', 'true');
		return { button, menu };
	}

	for (const { href, label } of NAV_LINKS) {
		test(`"${label}" navigates and closes the menu`, async ({ page }) => {
			await page.goto('/');
			await moveAwayFrom(page, href);
			const { button, menu } = await openMenu(page);
			await expect(menu.getByRole('link')).toHaveCount(NAV_LINKS.length);
			await menu.getByRole('link', { name: label }).click();
			await expect(menu).toBeHidden();
			await expect(button).toHaveAttribute('aria-expanded', 'false');
			await expectSection(page, href);
		});
	}

	test('closes with the close button', async ({ page }) => {
		await page.goto('/');
		const { button, menu } = await openMenu(page);
		await menu.getByRole('button', { name: 'Close menu' }).click();
		await expect(menu).toBeHidden();
		await expect(button).toHaveAttribute('aria-expanded', 'false');
	});

	test('closes with Escape', async ({ page }) => {
		await page.goto('/');
		const { button, menu } = await openMenu(page);
		await page.keyboard.press('Escape');
		await expect(menu).toBeHidden();
		await expect(button).toHaveAttribute('aria-expanded', 'false');
	});
});
