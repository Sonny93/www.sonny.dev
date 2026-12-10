import { getRelativeLocaleUrl } from 'astro:i18n';

import type { RoutePath } from '#constants/routes.ts';
import { LOCALES, type Locale } from '#i18n/ui.ts';

const LOCALE_PREFIX_PATTERN = new RegExp(`^/(?:${LOCALES.join('|')})(?=/|$)`);
const TRAILING_SLASH_PATTERN = /\/$/;

export function localizedUrl(locale: Locale, routePath: RoutePath): string {
	return getRelativeLocaleUrl(locale, routePath);
}

export function localizedFileUrl(locale: Locale, routePath: RoutePath): string {
	return localizedUrl(locale, routePath).replace(TRAILING_SLASH_PATTERN, '');
}

export function switchedLocaleUrl(
	targetLocale: Locale,
	currentPathname: string
): string {
	const pathWithoutLocale = currentPathname
		.replace(LOCALE_PREFIX_PATTERN, '')
		.replace(/^\//, '');

	return getRelativeLocaleUrl(targetLocale, pathWithoutLocale);
}
