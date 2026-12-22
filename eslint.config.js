import { defineConfig, globalIgnores } from 'eslint/config';
import prettier from 'eslint-config-prettier';
import js from '@eslint/js';
import astro from 'eslint-plugin-astro';
import tseslint from 'typescript-eslint';
import globals from 'globals';

export default defineConfig(
	globalIgnores([
		'dist/',
		'.astro/',
		'.vercel/',
		'.netlify/',
		'.wrangler/',
		'.output/',
		'playwright-report/',
		'test-results/'
	]),
	js.configs.recommended,
	tseslint.configs.recommended,
	astro.configs.recommended,
	prettier,
	{
		languageOptions: {
			globals: { ...globals.browser, ...globals.node }
		}
	}
);
