import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
	detectTheme,
	getUpcomingYear,
	isInDateWindow,
	parseArgs,
	resolveDate,
	resolveTheme,
} from './resolver.mjs';
import { buildFooterSvg, buildHeroSvg, buildStackSvg, escapeXml } from './svg.mjs';

describe('isInDateWindow', () => {
	it('handles same-year windows inclusively', () => {
		assert.equal(isInDateWindow(10, 19, [10, 20], [11, 2]), false);
		assert.equal(isInDateWindow(10, 20, [10, 20], [11, 2]), true);
		assert.equal(isInDateWindow(11, 2, [10, 20], [11, 2]), true);
		assert.equal(isInDateWindow(11, 3, [10, 20], [11, 2]), false);
	});

	it('handles year-wrapping windows inclusively', () => {
		assert.equal(isInDateWindow(12, 26, [12, 27], [1, 7]), false);
		assert.equal(isInDateWindow(12, 27, [12, 27], [1, 7]), true);
		assert.equal(isInDateWindow(12, 31, [12, 27], [1, 7]), true);
		assert.equal(isInDateWindow(1, 1, [12, 27], [1, 7]), true);
		assert.equal(isInDateWindow(1, 7, [12, 27], [1, 7]), true);
		assert.equal(isInDateWindow(1, 8, [12, 27], [1, 7]), false);
	});
});

describe('detectTheme boundary dates', () => {
	const cases = [
		['2026-10-19', 'default'],
		['2026-10-20', 'halloween'],
		['2026-10-31', 'halloween'],
		['2026-11-02', 'halloween'],
		['2026-11-03', 'default'],
		['2026-11-30', 'default'],
		['2026-12-01', 'christmas'],
		['2026-12-25', 'christmas'],
		['2026-12-26', 'christmas'],
		['2026-12-27', 'newyear'],
		['2026-12-31', 'newyear'],
		['2027-01-01', 'newyear'],
		['2027-01-07', 'newyear'],
		['2027-01-08', 'default'],
		['2026-06-15', 'default'],
	];

	for (const [dateStr, expected] of cases) {
		it(`${dateStr} -> ${expected}`, () => {
			assert.equal(detectTheme(resolveDate(dateStr)), expected);
		});
	}
});

describe('getUpcomingYear', () => {
	it('advances by one in December', () => {
		assert.equal(getUpcomingYear(resolveDate('2026-12-28')), 2027);
	});

	it('keeps the current year in January', () => {
		assert.equal(getUpcomingYear(resolveDate('2027-01-03')), 2027);
	});
});

describe('resolveDate & parseArgs validation', () => {
	it('rejects malformed or impossible dates', () => {
		assert.throws(() => resolveDate('2026-13-01'));
		assert.throws(() => resolveDate('2026-02-30'));
		assert.throws(() => resolveDate('28-12-2026'));
	});

	it('parses known flags and rejects unknown ones', () => {
		assert.deepEqual(
			parseArgs(['node', 'script', '--theme=halloween', '--date=2026-10-31', '--check']),
			{ theme: 'halloween', date: '2026-10-31', check: true },
		);
		assert.throws(() => parseArgs(['node', 'script', '--bogus']));
	});

	it('rejects unknown theme overrides', () => {
		assert.throws(() => resolveTheme(resolveDate('2026-06-15'), 'easter'));
	});
});

describe('SVG rendering safety', () => {
	it('escapes XML special characters', () => {
		assert.equal(escapeXml('A & B <C> "D"'), 'A &amp; B &lt;C&gt; &quot;D&quot;');
	});

	it('never leaves unescaped ampersands in hero, stack, or footer SVGs', () => {
		for (const id of ['default', 'halloween', 'christmas', 'newyear']) {
			const theme = resolveTheme(resolveDate('2026-12-28'), id);
			for (const mode of ['dark', 'light']) {
				const hero = buildHeroSvg(theme, mode);
				const stack = buildStackSvg(theme, mode);
				const footer = buildFooterSvg(theme, mode);
				assert.doesNotMatch(hero, /&(?!(?:amp|lt|gt|quot|apos);)/);
				assert.doesNotMatch(stack, /&(?!(?:amp|lt|gt|quot|apos);)/);
				assert.doesNotMatch(footer, /&(?!(?:amp|lt|gt|quot|apos);)/);
			}
		}
	});
});
