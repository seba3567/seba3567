#!/usr/bin/env node
/**
 * Generates seasonal Dark + Light header/footer SVGs for @seba3567's GitHub
 * profile README, with zero external dependencies.
 *
 * Themes (auto-selected by UTC date, or override with --theme / --date):
 *   - halloween : Oct 20 – Nov 2
 *   - christmas : Dec 1  – Dec 26
 *   - newyear   : Dec 27 – Jan 7
 *   - default   : rest of the year (seba3567.cl house palette)
 *
 * Usage:
 *   node scripts/update-theme.mjs
 *   node scripts/update-theme.mjs --date=2026-10-31
 *   node scripts/update-theme.mjs --theme=christmas
 *   node scripts/update-theme.mjs --theme=default
 */

import { mkdirSync, readFileSync, writeFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const ROOT = process.cwd();
const ASSETS_DIR = join(ROOT, 'assets');
const README_PATH = join(ROOT, 'README.md');

function parseArgs(argv) {
	const args = { theme: null, date: null };
	for (const arg of argv.slice(2)) {
		if (arg.startsWith('--theme=')) args.theme = arg.slice(8).toLowerCase();
		else if (arg.startsWith('--date=')) args.date = arg.slice(7);
	}
	return args;
}

function resolveDate(dateStr) {
	if (!dateStr) return new Date();
	const parsed = new Date(`${dateStr}T12:00:00Z`);
	if (Number.isNaN(parsed.getTime())) {
		throw new Error(`Invalid --date value: ${dateStr} (expected YYYY-MM-DD)`);
	}
	return parsed;
}

function detectTheme(date) {
	const m = date.getUTCMonth() + 1; // 1..12
	const d = date.getUTCDate(); // 1..31

	if ((m === 10 && d >= 20) || (m === 11 && d <= 2)) return 'halloween';
	if (m === 12 && d >= 1 && d <= 26) return 'christmas';
	if ((m === 12 && d >= 27) || (m === 1 && d <= 7)) return 'newyear';
	return 'default';
}

function upcomingYear(date) {
	const m = date.getUTCMonth() + 1;
	const y = date.getUTCFullYear();
	return m === 12 ? y + 1 : y;
}

function getThemeConfig(themeName, date) {
	const ny = upcomingYear(date);

	const themes = {
		default: {
			id: 'default',
			badgeText: '@SEBA3567 · CHILE',
			footerNote: 'SEBASTIÁN MUÑOZ · @SEBA3567 · SEBA3567.CL',
			codeComment: 'const profile = {',
			codeAccentValue: '"Software & Data"',
			codeStatus: '"Open to collab"',
			dark: {
				bg1: '#09090b',
				bg2: '#0f0f12',
				bg3: '#09090b',
				accent: '#f97316',
				accentSoft: '#fb923c',
				accentLight: '#fed7aa',
				glow1: '#f97316',
				glow2: '#fb923c',
				textMain1: '#fafafa',
				textMain2: '#e4e4e7',
				textMain3: '#a1a1aa',
				textSub: '#a1a1aa',
				chipBg: '#18181b',
				chipBorder: '#27272a',
				chipText: '#d4d4d8',
				cardBg: '#0d0d10',
				cardBorder: '#ffffff',
				cardBorderOpacity: '0.10',
				gridColor: '#ffffff',
				gridOpacity: '0.035',
				borderStartOpacity: '0.48',
				borderMidOpacity: '0.14',
				footerText: '#71717a',
			},
			light: {
				bg1: '#fafafa',
				bg2: '#f4f4f5',
				bg3: '#ffffff',
				accent: '#ea580c',
				accentSoft: '#f97316',
				accentLight: '#9a3412',
				glow1: '#fb923c',
				glow2: '#fdba74',
				textMain1: '#09090b',
				textMain2: '#18181b',
				textMain3: '#52525b',
				textSub: '#52525b',
				chipBg: '#ffffff',
				chipBorder: '#e4e4e7',
				chipText: '#27272a',
				cardBg: '#ffffff',
				cardBorder: '#09090b',
				cardBorderOpacity: '0.10',
				gridColor: '#09090b',
				gridOpacity: '0.045',
				borderStartOpacity: '0.45',
				borderMidOpacity: '0.12',
				footerText: '#71717a',
			},
		},

		halloween: {
			id: 'halloween',
			badgeText: 'HALLOWEEN · @SEBA3567',
			footerNote: 'SEBASTIÁN MUÑOZ · @SEBA3567 · HALLOWEEN EDITION',
			codeAccentValue: '"Software & Data"',
			codeStatus: '"Spooky season"',
			dark: {
				bg1: '#09070d',
				bg2: '#120d1a',
				bg3: '#09070d',
				accent: '#f97316',
				accentSoft: '#a855f7',
				accentLight: '#fed7aa',
				glow1: '#f97316',
				glow2: '#a855f7',
				textMain1: '#fafafa',
				textMain2: '#f3e8ff',
				textMain3: '#c4b5fd',
				textSub: '#a1a1aa',
				chipBg: '#17111f',
				chipBorder: '#3b2c4d',
				chipText: '#e9d5ff',
				cardBg: '#0d0914',
				cardBorder: '#c084fc',
				cardBorderOpacity: '0.20',
				gridColor: '#c084fc',
				gridOpacity: '0.04',
				borderStartOpacity: '0.55',
				borderMidOpacity: '0.18',
				footerText: '#a78bfa',
			},
			light: {
				bg1: '#faf5ff',
				bg2: '#fff7ed',
				bg3: '#ffffff',
				accent: '#ea580c',
				accentSoft: '#9333ea',
				accentLight: '#7c2d12',
				glow1: '#fb923c',
				glow2: '#c084fc',
				textMain1: '#181024',
				textMain2: '#2e1065',
				textMain3: '#6b21a8',
				textSub: '#52525b',
				chipBg: '#ffffff',
				chipBorder: '#e9d5ff',
				chipText: '#3b0764',
				cardBg: '#ffffff',
				cardBorder: '#9333ea',
				cardBorderOpacity: '0.18',
				gridColor: '#7e22ce',
				gridOpacity: '0.04',
				borderStartOpacity: '0.45',
				borderMidOpacity: '0.14',
				footerText: '#6b21a8',
			},
		},

		christmas: {
			id: 'christmas',
			badgeText: `NAVIDAD ${date.getUTCFullYear()} · @SEBA3567`,
			footerNote: `SEBASTIÁN MUÑOZ · @SEBA3567 · FELICES FIESTAS ${date.getUTCFullYear()}`,
			codeAccentValue: '"Software & Data"',
			codeStatus: '"Holiday mode"',
			dark: {
				bg1: '#070b09',
				bg2: '#0b1410',
				bg3: '#09090b',
				accent: '#10b981',
				accentSoft: '#ef4444',
				accentLight: '#a7f3d0',
				glow1: '#10b981',
				glow2: '#ef4444',
				textMain1: '#fafafa',
				textMain2: '#ecfdf5',
				textMain3: '#6ee7b7',
				textSub: '#a1a1aa',
				chipBg: '#0f1a15',
				chipBorder: '#1f3a2e',
				chipText: '#d1fae5',
				cardBg: '#09110d',
				cardBorder: '#34d399',
				cardBorderOpacity: '0.18',
				gridColor: '#34d399',
				gridOpacity: '0.038',
				borderStartOpacity: '0.52',
				borderMidOpacity: '0.16',
				footerText: '#6ee7b7',
			},
			light: {
				bg1: '#f0fdf4',
				bg2: '#fef2f2',
				bg3: '#ffffff',
				accent: '#059669',
				accentSoft: '#dc2626',
				accentLight: '#065f46',
				glow1: '#34d399',
				glow2: '#f87171',
				textMain1: '#062016',
				textMain2: '#064e3b',
				textMain3: '#047857',
				textSub: '#52525b',
				chipBg: '#ffffff',
				chipBorder: '#bbf7d0',
				chipText: '#064e3b',
				cardBg: '#ffffff',
				cardBorder: '#059669',
				cardBorderOpacity: '0.18',
				gridColor: '#047857',
				gridOpacity: '0.04',
				borderStartOpacity: '0.45',
				borderMidOpacity: '0.14',
				footerText: '#047857',
			},
		},

		newyear: {
			id: 'newyear',
			badgeText: `AÑO NUEVO ${ny} · @SEBA3567`,
			footerNote: `SEBASTIÁN MUÑOZ · @SEBA3567 · FELIZ ${ny}`,
			codeAccentValue: '"Software & Data"',
			codeStatus: `"Ready for ${ny}"`,
			dark: {
				bg1: '#07090f',
				bg2: '#0d111a',
				bg3: '#09090b',
				accent: '#f59e0b',
				accentSoft: '#fde68a',
				accentLight: '#fef3c7',
				glow1: '#f59e0b',
				glow2: '#38bdf8',
				textMain1: '#fafafa',
				textMain2: '#fef3c7',
				textMain3: '#fbbf24',
				textSub: '#a1a1aa',
				chipBg: '#131620',
				chipBorder: '#2c3040',
				chipText: '#fde68a',
				cardBg: '#0b0e15',
				cardBorder: '#fbbf24',
				cardBorderOpacity: '0.20',
				gridColor: '#fbbf24',
				gridOpacity: '0.035',
				borderStartOpacity: '0.58',
				borderMidOpacity: '0.18',
				footerText: '#d4a34a',
			},
			light: {
				bg1: '#fffbeb',
				bg2: '#f8fafc',
				bg3: '#ffffff',
				accent: '#d97706',
				accentSoft: '#0284c7',
				accentLight: '#92400e',
				glow1: '#fbbf24',
				glow2: '#7dd3fc',
				textMain1: '#0f172a',
				textMain2: '#1e293b',
				textMain3: '#b45309',
				textSub: '#475569',
				chipBg: '#ffffff',
				chipBorder: '#fde68a',
				chipText: '#78350f',
				cardBg: '#ffffff',
				cardBorder: '#d97706',
				cardBorderOpacity: '0.20',
				gridColor: '#b45309',
				gridOpacity: '0.038',
				borderStartOpacity: '0.45',
				borderMidOpacity: '0.14',
				footerText: '#92400e',
			},
		},
	};

	if (!themes[themeName]) {
		throw new Error(
			`Unknown theme "${themeName}". Valid: ${Object.keys(themes).join(', ')}`,
		);
	}
	return themes[themeName];
}

function seasonalDecorations(themeId, p) {
	if (themeId === 'newyear') {
		// Minimalist golden sparks & starbursts (restrained, editorial)
		return `
    <g opacity="0.85">
      <g transform="translate(566, 48)">
        <path d="M0 -9 L1.8 -1.8 L9 0 L1.8 1.8 L0 9 L-1.8 1.8 L-9 0 L-1.8 -1.8 Z" fill="${p.accent}">
          <animate attributeName="opacity" values="0.9;0.25;0.9" dur="3.1s" repeatCount="indefinite"/>
        </path>
      </g>
      <g transform="translate(596, 78)">
        <path d="M0 -5 L1 -1 L5 0 L1 1 L0 5 L-1 1 L-5 0 L-1 -1 Z" fill="${p.accentSoft}">
          <animate attributeName="opacity" values="0.35;0.95;0.35" dur="2.4s" repeatCount="indefinite"/>
        </path>
      </g>
      <g transform="translate(534, 88)">
        <path d="M0 -4 L0.8 -0.8 L4 0 L0.8 0.8 L0 4 L-0.8 0.8 L-4 0 L-0.8 -0.8 Z" fill="${p.glow2}">
          <animate attributeName="opacity" values="0.7;0.2;0.7" dur="2.8s" repeatCount="indefinite"/>
        </path>
      </g>
      <circle cx="578" cy="122" r="1.6" fill="${p.accentSoft}">
        <animate attributeName="opacity" values="0.2;0.85;0.2" dur="2.2s" repeatCount="indefinite"/>
      </circle>
      <circle cx="548" cy="40" r="1.4" fill="${p.accent}">
        <animate attributeName="opacity" values="0.8;0.2;0.8" dur="3.5s" repeatCount="indefinite"/>
      </circle>
      <circle cx="872" cy="36" r="1.8" fill="${p.accentSoft}">
        <animate attributeName="opacity" values="0.3;0.9;0.3" dur="2.7s" repeatCount="indefinite"/>
      </circle>
      <g transform="translate(866, 192)">
        <path d="M0 -5 L1 -1 L5 0 L1 1 L0 5 L-1 1 L-5 0 L-1 -1 Z" fill="${p.accent}">
          <animate attributeName="opacity" values="0.8;0.25;0.8" dur="3.2s" repeatCount="indefinite"/>
        </path>
      </g>
    </g>`;
	}

	if (themeId === 'christmas') {
		// Minimalist falling snow dots + subtle pine/gold accents
		return `
    <g fill="${p.textMain1}" opacity="0.55">
      <circle cx="540" cy="34" r="1.8">
        <animate attributeName="cy" values="20;210" dur="9s" repeatCount="indefinite"/>
        <animate attributeName="opacity" values="0;0.6;0" dur="9s" repeatCount="indefinite"/>
      </circle>
      <circle cx="585" cy="80" r="1.4">
        <animate attributeName="cy" values="10;210" dur="7.5s" begin="1.2s" repeatCount="indefinite"/>
        <animate attributeName="opacity" values="0;0.5;0" dur="7.5s" begin="1.2s" repeatCount="indefinite"/>
      </circle>
      <circle cx="482" cy="60" r="1.6">
        <animate attributeName="cy" values="0;215" dur="10.5s" begin="2.4s" repeatCount="indefinite"/>
        <animate attributeName="opacity" values="0;0.55;0" dur="10.5s" begin="2.4s" repeatCount="indefinite"/>
      </circle>
      <circle cx="870" cy="40" r="1.5">
        <animate attributeName="cy" values="10;210" dur="8.2s" begin="0.6s" repeatCount="indefinite"/>
        <animate attributeName="opacity" values="0;0.5;0" dur="8.2s" begin="0.6s" repeatCount="indefinite"/>
      </circle>
      <circle cx="340" cy="18" r="1.2">
        <animate attributeName="cy" values="0;210" dur="11s" begin="3s" repeatCount="indefinite"/>
        <animate attributeName="opacity" values="0;0.4;0" dur="11s" begin="3s" repeatCount="indefinite"/>
      </circle>
    </g>
    <g transform="translate(576, 56)" opacity="0.78">
      <path d="M0 -8 L1.8 -1.8 L8 0 L1.8 1.8 L0 8 L-1.8 1.8 L-8 0 L-1.8 -1.8 Z" fill="#fbbf24"/>
      <circle cx="18" cy="-14" r="2.2" fill="${p.accentSoft}"/>
      <circle cx="-16" cy="10" r="2" fill="${p.accent}"/>
    </g>`;
	}

	if (themeId === 'halloween') {
		// Minimalist crescent moon + subtle geometric stars
		return `
    <g transform="translate(568, 56)" opacity="0.85">
      <circle cx="0" cy="0" r="16" fill="${p.accentSoft}" fill-opacity="0.16"/>
      <path d="M4 -11 A11 11 0 1 0 4 11 A8.5 8.5 0 1 1 4 -11 Z" fill="${p.accent}"/>
      <circle cx="-22" cy="-10" r="1.4" fill="${p.accentSoft}">
        <animate attributeName="opacity" values="0.9;0.25;0.9" dur="2.6s" repeatCount="indefinite"/>
      </circle>
      <circle cx="20" cy="12" r="1.2" fill="${p.accent}">
        <animate attributeName="opacity" values="0.3;0.95;0.3" dur="3.1s" repeatCount="indefinite"/>
      </circle>
      <path d="M-40 12 Q-35 7 -30 11 Q-25 7 -20 12 Q-25 10 -30 14 Q-35 10 -40 12 Z" fill="${p.textMain3}" opacity="0.5"/>
    </g>`;
	}

	return '';
}

function escapeXml(str) {
	return String(str)
		.replace(/&/g, '&amp;')
		.replace(/</g, '&lt;')
		.replace(/>/g, '&gt;');
}

function buildHeroSvg(theme, mode) {
	const p = theme[mode];
	const decor = seasonalDecorations(theme.id, p);
	const badgeWidth = Math.max(166, Math.round(theme.badgeText.length * 7.1 + 42));

	return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 220" width="900" height="220" fill="none">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="900" y2="220" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="${p.bg1}"/>
      <stop offset="55%" stop-color="${p.bg2}"/>
      <stop offset="100%" stop-color="${p.bg3}"/>
    </linearGradient>

    <radialGradient id="glow-a" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(185 58) rotate(22) scale(360 165)">
      <stop offset="0%" stop-color="${p.glow1}" stop-opacity="${mode === 'dark' ? '0.24' : '0.18'}"/>
      <stop offset="55%" stop-color="${p.glow1}" stop-opacity="${mode === 'dark' ? '0.07' : '0.05'}"/>
      <stop offset="100%" stop-color="${p.glow1}" stop-opacity="0"/>
    </radialGradient>

    <radialGradient id="glow-b" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(770 180) rotate(-18) scale(280 130)">
      <stop offset="0%" stop-color="${p.glow2}" stop-opacity="${mode === 'dark' ? '0.14' : '0.12'}"/>
      <stop offset="100%" stop-color="${p.glow2}" stop-opacity="0"/>
    </radialGradient>

    <linearGradient id="border-grad" x1="0" y1="0" x2="900" y2="0" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="${p.accent}" stop-opacity="${p.borderStartOpacity}"/>
      <stop offset="40%" stop-color="${p.cardBorder}" stop-opacity="${p.borderMidOpacity}"/>
      <stop offset="100%" stop-color="${p.accentSoft}" stop-opacity="0.18"/>
    </linearGradient>

    <linearGradient id="name-grad" x1="0" y1="0" x2="430" y2="0" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="${p.textMain1}"/>
      <stop offset="68%" stop-color="${p.textMain2}"/>
      <stop offset="100%" stop-color="${p.textMain3}"/>
    </linearGradient>

    <linearGradient id="accent-line" x1="0" y1="0" x2="180" y2="0" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="${p.accent}"/>
      <stop offset="100%" stop-color="${p.accentSoft}" stop-opacity="0"/>
    </linearGradient>

    <pattern id="grid" width="36" height="36" patternUnits="userSpaceOnUse">
      <path d="M 36 0 L 0 0 0 36" fill="none" stroke="${p.gridColor}" stroke-opacity="${p.gridOpacity}" stroke-width="1"/>
    </pattern>

    <clipPath id="clip">
      <rect x="0.5" y="0.5" width="899" height="219" rx="16"/>
    </clipPath>
  </defs>

  <g clip-path="url(#clip)">
    <rect width="900" height="220" fill="url(#bg)"/>
    <rect width="900" height="220" fill="url(#grid)"/>
    <rect width="900" height="220" fill="url(#glow-a)"/>
    <rect width="900" height="220" fill="url(#glow-b)"/>

    <line x1="0" y1="1" x2="900" y2="1" stroke="url(#border-grad)" stroke-width="1"/>

    ${decor}

    <!-- Seasonal / status badge -->
    <g transform="translate(48, 34)">
      <rect x="0" y="0" width="${badgeWidth}" height="24" rx="4" fill="${p.accent}" fill-opacity="${mode === 'dark' ? '0.12' : '0.10'}" stroke="${p.accent}" stroke-opacity="0.36" stroke-width="1"/>
      <circle cx="13" cy="12" r="3" fill="${p.accent}">
        <animate attributeName="opacity" values="1;0.35;1" dur="2.2s" repeatCount="indefinite"/>
      </circle>
      <text x="24" y="15.5" font-family="ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace" font-size="10.2" font-weight="600" letter-spacing="0.07em" fill="${p.accentLight}">${theme.badgeText}</text>
    </g>

    <!-- Main heading -->
    <text x="48" y="112" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Inter, Helvetica, Arial, sans-serif" font-size="44" font-weight="700" letter-spacing="-0.035em" fill="url(#name-grad)">Sebastián Muñoz</text>

    <!-- Accent hairline -->
    <rect x="48" y="126" width="168" height="2" rx="1" fill="url(#accent-line)"/>

    <!-- Subtitle -->
    <text x="48" y="156" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Inter, Helvetica, Arial, sans-serif" font-size="15.5" font-weight="400" fill="${p.textSub}">Ingeniero en Informática · Backend, Datos &amp; Calidad de Software</text>

    <!-- Focus chips (rectangular house style) -->
    <g transform="translate(48, 174)" font-family="ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace" font-size="10" font-weight="600" fill="${p.chipText}">
      <rect x="0" y="0" width="84" height="22" fill="${p.chipBg}" stroke="${p.chipBorder}" stroke-width="1"/>
      <text x="42" y="14.5" text-anchor="middle" letter-spacing="0.06em">BACKEND</text>

      <rect x="92" y="0" width="102" height="22" fill="${p.chipBg}" stroke="${p.chipBorder}" stroke-width="1"/>
      <text x="143" y="14.5" text-anchor="middle" letter-spacing="0.06em">DATA &amp; BI</text>

      <rect x="202" y="0" width="66" height="22" fill="${p.chipBg}" stroke="${p.chipBorder}" stroke-width="1"/>
      <text x="235" y="14.5" text-anchor="middle" letter-spacing="0.06em">QA</text>

      <rect x="276" y="0" width="82" height="22" fill="${p.chipBg}" stroke="${p.chipBorder}" stroke-width="1"/>
      <text x="317" y="14.5" text-anchor="middle" letter-spacing="0.06em">MOBILE</text>
    </g>

    <!-- Right-side code card -->
    <g transform="translate(618, 36)">
      <rect width="234" height="148" rx="10" fill="${p.cardBg}" fill-opacity="${mode === 'dark' ? '0.88' : '0.94'}" stroke="${p.cardBorder}" stroke-opacity="${p.cardBorderOpacity}" stroke-width="1"/>
      <line x1="0" y1="28" x2="234" y2="28" stroke="${p.cardBorder}" stroke-opacity="${mode === 'dark' ? '0.08' : '0.08'}" stroke-width="1"/>
      <circle cx="15" cy="14" r="3" fill="${mode === 'dark' ? '#3f3f46' : '#d4d4d8'}"/>
      <circle cx="26" cy="14" r="3" fill="${mode === 'dark' ? '#3f3f46' : '#d4d4d8'}"/>
      <circle cx="37" cy="14" r="3" fill="${p.accent}" fill-opacity="0.9"/>
      <text x="220" y="17.5" text-anchor="end" font-family="ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace" font-size="9.5" fill="${p.footerText}">profile.ts</text>

      <g font-family="ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace" font-size="11">
        <text x="16" y="52" fill="${p.accent}">const</text>
        <text x="56" y="52" fill="${p.textMain1}">profile</text>
        <text x="108" y="52" fill="${p.footerText}">= {</text>

        <text x="28" y="74" fill="${p.textSub}">focus:</text>
        <text x="74" y="74" fill="${p.accentLight}">${escapeXml(theme.codeAccentValue)}</text>
        <text x="191" y="74" fill="${p.footerText}">,</text>

        <text x="28" y="94" fill="${p.textSub}">lang:</text>
        <text x="68" y="94" fill="${p.accentLight}">"ES / EN"</text>
        <text x="131" y="94" fill="${p.footerText}">,</text>

        <text x="28" y="114" fill="${p.textSub}">status:</text>
        <text x="80" y="114" fill="${p.accentLight}">${escapeXml(theme.codeStatus)}</text>

        <text x="16" y="134" fill="${p.footerText}">};</text>
      </g>
    </g>
  </g>

  <rect x="0.5" y="0.5" width="899" height="219" rx="16" stroke="url(#border-grad)" stroke-width="1"/>
</svg>
`;
}

function buildFooterSvg(theme, mode) {
	const p = theme[mode];
	return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 54" width="900" height="54" fill="none">
  <defs>
    <linearGradient id="line" x1="0" y1="0" x2="900" y2="0" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="${p.accent}" stop-opacity="0"/>
      <stop offset="25%" stop-color="${p.accent}" stop-opacity="0.45"/>
      <stop offset="50%" stop-color="${p.accentSoft}" stop-opacity="0.6"/>
      <stop offset="75%" stop-color="${p.accent}" stop-opacity="0.45"/>
      <stop offset="100%" stop-color="${p.accent}" stop-opacity="0"/>
    </linearGradient>
  </defs>
  <line x1="24" y1="10" x2="876" y2="10" stroke="url(#line)" stroke-width="1"/>
  <text x="450" y="34" text-anchor="middle" font-family="ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace" font-size="10.5" letter-spacing="0.09em" fill="${p.footerText}">${theme.footerNote}</text>
</svg>
`;
}

function updateReadmeAccent(theme) {
	if (!existsSync(README_PATH)) return;
	const raw = readFileSync(README_PATH, 'utf8');
	const accentHex = theme.dark.accent.replace('#', '');
	const updated = raw.replace(
		/<!--THEME_BADGE_COLOR-->[\s\S]*?<!--\/THEME_BADGE_COLOR-->/g,
		`<!--THEME_BADGE_COLOR--><a href="https://seba3567.cl"><img src="https://img.shields.io/badge/Portafolio-seba3567.cl-${accentHex}?style=flat-square&logo=safari&logoColor=white" alt="Portafolio seba3567.cl" /></a><!--/THEME_BADGE_COLOR-->`,
	);
	if (updated !== raw) writeFileSync(README_PATH, updated, 'utf8');
}

function main() {
	const args = parseArgs(process.argv);
	const date = resolveDate(args.date);
	const themeName = args.theme ?? detectTheme(date);
	const theme = getThemeConfig(themeName, date);

	mkdirSync(ASSETS_DIR, { recursive: true });

	writeFileSync(join(ASSETS_DIR, 'hero-dark.svg'), buildHeroSvg(theme, 'dark'), 'utf8');
	writeFileSync(join(ASSETS_DIR, 'hero-light.svg'), buildHeroSvg(theme, 'light'), 'utf8');
	writeFileSync(join(ASSETS_DIR, 'footer-dark.svg'), buildFooterSvg(theme, 'dark'), 'utf8');
	writeFileSync(join(ASSETS_DIR, 'footer-light.svg'), buildFooterSvg(theme, 'light'), 'utf8');

	// Also keep single hero.svg / footer.svg pointing to dark for direct viewers
	writeFileSync(join(ASSETS_DIR, 'hero.svg'), buildHeroSvg(theme, 'dark'), 'utf8');
	writeFileSync(join(ASSETS_DIR, 'footer.svg'), buildFooterSvg(theme, 'dark'), 'utf8');

	updateReadmeAccent(theme);

	console.log(`Updated profile theme: ${theme.id} (${date.toISOString().slice(0, 10)})`);
}

main();
