#!/usr/bin/env node
/**
 * Thin CLI / I/O entrypoint for seasonal GitHub profile asset generation.
 * All pure logic lives in ./theme/ (config, resolver, svg).
 *
 * Usage:
 *   node scripts/update-theme.mjs
 *   node scripts/update-theme.mjs --date=2026-10-31
 *   node scripts/update-theme.mjs --theme=christmas
 *   node scripts/update-theme.mjs --check   # exits 1 if assets are stale
 */

import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { parseArgs, resolveDate, resolveTheme } from './theme/resolver.mjs';
import { buildFooterSvg, buildHeroSvg, buildStackSvg } from './theme/svg.mjs';

const ROOT = process.cwd();
const ASSETS_DIR = join(ROOT, 'assets');
const README_PATH = join(ROOT, 'README.md');

/** Writes a file only if its content changed. Returns true when updated. */
function writeIfChanged(filePath, nextContent, { checkOnly }) {
	const current = existsSync(filePath) ? readFileSync(filePath, 'utf8') : null;
	if (current === nextContent) return false;
	if (!checkOnly) writeFileSync(filePath, nextContent, 'utf8');
	return true;
}

function buildReadmeWithAccent(raw, theme) {
	const accentHex = theme.dark.accent.replace('#', '');
	return raw.replace(
		/<!--THEME_BADGE_COLOR-->[\s\S]*?<!--\/THEME_BADGE_COLOR-->/g,
		`<!--THEME_BADGE_COLOR--><a href="https://seba3567.cl"><img src="https://img.shields.io/badge/Portafolio-seba3567.cl-${accentHex}?style=flat-square&logo=safari&logoColor=white" alt="Portafolio seba3567.cl" /></a><!--/THEME_BADGE_COLOR-->`,
	);
}

function main() {
	const args = parseArgs(process.argv);
	const date = resolveDate(args.date);
	const theme = resolveTheme(date, args.theme);

	const outputs = [
		['hero-dark.svg', buildHeroSvg(theme, 'dark')],
		['hero-light.svg', buildHeroSvg(theme, 'light')],
		['stack-dark.svg', buildStackSvg(theme, 'dark')],
		['stack-light.svg', buildStackSvg(theme, 'light')],
		['footer-dark.svg', buildFooterSvg(theme, 'dark')],
		['footer-light.svg', buildFooterSvg(theme, 'light')],
		['hero.svg', buildHeroSvg(theme, 'dark')],
		['stack.svg', buildStackSvg(theme, 'dark')],
		['footer.svg', buildFooterSvg(theme, 'dark')],
	];

	if (!args.check) mkdirSync(ASSETS_DIR, { recursive: true });

	const changed = [];
	for (const [filename, content] of outputs) {
		const target = join(ASSETS_DIR, filename);
		if (writeIfChanged(target, content, { checkOnly: args.check })) {
			changed.push(`assets/${filename}`);
		}
	}

	if (existsSync(README_PATH)) {
		const currentReadme = readFileSync(README_PATH, 'utf8');
		const nextReadme = buildReadmeWithAccent(currentReadme, theme);
		if (writeIfChanged(README_PATH, nextReadme, { checkOnly: args.check })) {
			changed.push('README.md');
		}
	}

	const isoDate = date.toISOString().slice(0, 10);
	if (args.check && changed.length > 0) {
		console.error(
			`Theme "${theme.id}" (${isoDate}) is out of date: ${changed.join(', ')}`,
		);
		process.exitCode = 1;
		return;
	}

	const summary = changed.length > 0 ? `updated: ${changed.join(', ')}` : 'no changes';
	console.log(`Theme "${theme.id}" (${isoDate}) — ${summary}`);
}

main();
