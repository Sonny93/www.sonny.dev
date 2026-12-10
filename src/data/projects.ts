import type { Locale } from '#i18n/ui.ts';

type ProjectContent = {
	readonly description: string;
};

export type Project = {
	readonly name: string;
	readonly languages: readonly string[];
	readonly thumbnailUrl: string;
	readonly hasCustomThumbnail?: boolean;
	readonly screenshotDismissButton?: string;
	readonly url?: string;
	readonly documentationUrl?: string;
	readonly githubUrl?: string;
	readonly content: Record<Locale, ProjectContent>;
};

export const projects: readonly Project[] = [
	{
		name: 'MyLinks',
		languages: ['Adonis', 'Inertia', 'React', 'Tailwind CSS'],
		thumbnailUrl: 'my-links.webp',
		url: 'https://www.mylinks.app/',
		githubUrl: 'https://github.com/my-links/my-links',
		content: {
			fr: {
				description:
					"MyLinks est un outil qui vous permet de gérer vos liens favoris dans une interface intuitive. Projet libre et open source, axé sur la confidentialité et l'auto-hébergement.",
			},
			en: {
				description:
					'MyLinks is a tool for managing your favorite links in an intuitive interface. A free and open-source project focused on privacy and self-hosting.',
			},
		},
	},
	{
		name: '@minimalstuff/ui',
		languages: ['TypeScript', 'React', 'Tailwind CSS'],
		thumbnailUrl: '@minimalstuff/ui.webp',
		hasCustomThumbnail: true,
		url: 'https://minimalstuff.github.io/ui',
		githubUrl: 'https://github.com/minimalstuff/ui',
		content: {
			fr: {
				description:
					"Librairie React configurable, riche en composants pour mobile et desktop, avec l'accessibilité au cœur.",
			},
			en: {
				description:
					'A configurable React library packed with components for mobile and desktop, with accessibility at its core.',
			},
		},
	},
	{
		name: 'Tunneler',
		languages: ['Rust', 'Tauri', 'React', 'TypeScript'],
		thumbnailUrl: 'tunneler.webp',
		documentationUrl: 'https://sonny93.github.io/tunneler/',
		githubUrl: 'https://github.com/Sonny93/tunneler',
		content: {
			fr: {
				description:
					'Gestionnaire de tunnels SSH pour Windows et Linux : un démon léger avec client SSH intégré, qui maintient les redirections de ports actives, et une fenêtre ouverte à la demande.',
			},
			en: {
				description:
					'SSH tunnel manager for Windows and Linux: a light daemon with an embedded SSH client that keeps port forwards running, and a window you open when you need it.',
			},
		},
	},
	{
		name: 'devslot',
		languages: ['Rust', 'Docker Compose', 'Claude Code'],
		thumbnailUrl: 'devslot.webp',
		hasCustomThumbnail: true,
		documentationUrl: 'https://github.com/Sonny93/devslot/tree/main/docs',
		githubUrl: 'https://github.com/Sonny93/devslot',
		content: {
			fr: {
				description:
					"Lancer plusieurs instances d'une même stack de dev sur une machine : chaque worktree a ses propres ports et son projet Compose, pour que des agents de code travaillent en parallèle.",
			},
			en: {
				description:
					'Run several instances of the same dev stack on one machine: each worktree gets its own ports and compose project, so coding agents can work in parallel.',
			},
		},
	},
	{
		name: 'Takumi',
		url: 'https://takumi.sonnydata.fr/',
		thumbnailUrl: 'takumi.webp',
		screenshotDismissButton: 'Got it',
		languages: ['Adonis', 'Inertia', 'React', 'Tailwind CSS'],
		content: {
			fr: { description: 'UI alternative à Anilist' },
			en: { description: 'Alternative UI for Anilist' },
		},
	},
	{
		name: 'Installerwindows.fr',
		languages: ['Adonis', 'Inertia', 'React', 'Tailwind CSS'],
		thumbnailUrl: 'installer-windows.webp',
		url: 'https://www.installerwindows.fr/',
		githubUrl: 'https://github.com/Sonny93/installerwindows.fr',
		content: {
			fr: {
				description:
					"Guides pour (ré)installer Windows 11 au propre et faire des optimisations saines pour votre machine. Il s'agit de guides complets, que vous devriez pouvoir suivre quel que soit votre niveau en informatique.",
			},
			en: {
				description:
					'Guides for (re)installing Windows 11 cleanly and applying sane optimizations to your machine. Comprehensive guides you can follow regardless of your technical level.',
			},
		},
	},
	{
		name: '@minimalstuff/tooling',
		languages: ['TypeScript', 'OXC', 'oxfmt', 'oxlint'],
		thumbnailUrl: '@minimalstuff/tooling.webp',
		githubUrl: 'https://github.com/minimalstuff/tooling',
		content: {
			fr: { description: 'Configuration OXC pour mes projets' },
			en: { description: 'OXC configuration for my projects' },
		},
	},
	{
		name: '@minimalstuff/waiting',
		languages: ['TypeScript', 'OXC', 'oxfmt', 'oxlint'],
		thumbnailUrl: '@minimalstuff/waiting.webp',
		githubUrl: 'https://github.com/minimalstuff/waiting',
		content: {
			fr: {
				description: 'Attendre que les services externes soient disponibles',
			},
			en: { description: 'Wait for external services to be available' },
		},
	},
];
