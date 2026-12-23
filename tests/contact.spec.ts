import { FORMSUBMIT_ID } from '../src/data/site';
import { test, expect, json } from './fixtures';
import type { Page } from '@playwright/test';

const ENDPOINT = `https://formsubmit.co/ajax/${FORMSUBMIT_ID}`;
const MESSAGE = { name: 'Ada', email: 'ada@example.com', message: 'Hello!' };

async function submit(page: Page) {
	await page.goto('/');
	const form = page.locator('#contact-form');
	for (const [label, value] of Object.entries(MESSAGE)) {
		await form.getByLabel(`${label}:`).fill(value);
	}
	await form.getByRole('button', { name: 'send' }).click();
	return form;
}

test('sends the message and confirms it', async ({ page }) => {
	let sent: unknown;
	await page.route(ENDPOINT, (route) => {
		sent = route.request().postDataJSON();
		return route.fulfill(json({ success: 'true' }));
	});

	const form = await submit(page);
	await expect(page.getByText('message sent')).toBeVisible();
	await expect(form).toBeHidden();
	expect(sent).toMatchObject(MESSAGE);
});

test('shows an error and keeps the input if sending fails', async ({ page }) => {
	await page.route(ENDPOINT, (route) => route.fulfill(json({ success: 'false' })));

	const form = await submit(page);
	await expect(form.getByText('Something went wrong')).toBeVisible();
	await expect(form.getByLabel('message:')).toHaveValue(MESSAGE.message);
	await expect(page.getByText('message sent')).toBeHidden();
});
