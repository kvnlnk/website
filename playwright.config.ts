import { defineConfig, devices } from '@playwright/test';

const CI = !!process.env.CI;
const PORT = Number(process.env.TEST_PORT ?? 4333);
const baseURL = `http://127.0.0.1:${PORT}`;

export default defineConfig({
	testDir: './tests',
	fullyParallel: true,
	forbidOnly: CI,
	workers: 4,
	reporter: [['list'], ['html', { open: 'never' }], ...(CI ? [['github'] as const] : [])],
	use: {
		...devices['Desktop Chrome'],
		baseURL,
		serviceWorkers: 'block',
		trace: 'retain-on-failure',
		// Skips the boot sequence and smooth scrolling; boot.spec.ts opts back in
		contextOptions: { reducedMotion: 'reduce' }
	},
	webServer: {
		// --ignore-lock: stay in the foreground, independent of a manually started preview
		command: `npx astro build && npx astro preview --ignore-lock --host 127.0.0.1 --port ${PORT}`,
		url: baseURL,
		// Fail if the port is taken instead of testing whatever is running there
		reuseExistingServer: false,
		timeout: 120_000
	}
});
