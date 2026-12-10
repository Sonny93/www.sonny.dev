import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';
import unocss from 'unocss/astro';

import { DEFAULT_LOCALE, LOCALES } from '#i18n/ui.ts';
import { readPostLastModifiedDates } from '#scripts/read_post_last_modified_dates.ts';

const DEFAULT_DEV_SERVER_PORT = 3333;
const DEV_SERVER_PORT = Number(process.env.PORT) || DEFAULT_DEV_SERVER_PORT;
const DEV_HOST = '0.0.0.0';
const SITE_URL = 'https://www.sonny.dev';
const LOCALE_REDIRECT_PAGE_URL = `${SITE_URL}/`;

const postLastModifiedDates = await readPostLastModifiedDates(SITE_URL);

export default defineConfig({
	output: 'static',
	site: SITE_URL,
	server: {
		port: DEV_SERVER_PORT,
		host: DEV_HOST,
	},
	i18n: {
		locales: [...LOCALES],
		defaultLocale: DEFAULT_LOCALE,
		routing: {
			prefixDefaultLocale: true,
			redirectToDefaultLocale: false,
		},
	},
	markdown: {
		shikiConfig: {
			themes: {
				light: 'vitesse-light',
				dark: 'vitesse-dark',
			},
		},
	},
	integrations: [
		unocss({ inspector: false }),
		sitemap({
			filter: (pageUrl) => pageUrl !== LOCALE_REDIRECT_PAGE_URL,
			serialize(sitemapItem) {
				const lastModifiedAt = postLastModifiedDates.get(sitemapItem.url);
				if (lastModifiedAt !== undefined)
					sitemapItem.lastmod = lastModifiedAt.toISOString();
				return sitemapItem;
			},
			i18n: {
				defaultLocale: DEFAULT_LOCALE,
				locales: Object.fromEntries(LOCALES.map((locale) => [locale, locale])),
			},
		}),
	],
});
