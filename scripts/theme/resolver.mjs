/**
 * Pure date / CLI / theme-resolution logic.
 * Contains no filesystem I/O so it can be unit-tested deterministically.
 */

import {
	createThemeDescriptor,
	DEFAULT_THEME_ID,
	THEME_WINDOWS,
	VALID_THEME_IDS,
} from './config.mjs';

const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

/** Converts a [month, day] pair into a comparable MMDD integer. */
function toMonthDay(month, day) {
	return month * 100 + day;
}

/**
 * Returns true if (month, day) falls inside an inclusive [start, end] window.
 * Supports year-wrapping ranges such as [12, 27] -> [1, 7].
 */
export function isInDateWindow(month, day, start, end) {
	const current = toMonthDay(month, day);
	const startKey = toMonthDay(start[0], start[1]);
	const endKey = toMonthDay(end[0], end[1]);

	if (startKey <= endKey) {
		return current >= startKey && current <= endKey;
	}
	return current >= startKey || current <= endKey;
}

/** Parses CLI flags (--theme=<id>, --date=<YYYY-MM-DD>, --check). */
export function parseArgs(argv) {
	const args = { theme: null, date: null, check: false };
	for (const arg of argv.slice(2)) {
		if (arg.startsWith('--theme=')) {
			args.theme = arg.slice(8).trim().toLowerCase() || null;
		} else if (arg.startsWith('--date=')) {
			args.date = arg.slice(7).trim() || null;
		} else if (arg === '--check') {
			args.check = true;
		} else {
			throw new Error(`Unknown flag: ${arg}`);
		}
	}
	return args;
}

/** Parses an ISO date string (YYYY-MM-DD) strictly at UTC noon. */
export function resolveDate(dateStr) {
	if (!dateStr) return new Date();
	if (!DATE_PATTERN.test(dateStr)) {
		throw new Error(`Invalid --date "${dateStr}". Expected YYYY-MM-DD.`);
	}
	const parsed = new Date(`${dateStr}T12:00:00Z`);
	if (Number.isNaN(parsed.getTime()) || parsed.toISOString().slice(0, 10) !== dateStr) {
		throw new Error(`Invalid calendar date: "${dateStr}".`);
	}
	return parsed;
}

/** Selects the active seasonal theme id for a UTC Date. */
export function detectTheme(date) {
	const month = date.getUTCMonth() + 1;
	const day = date.getUTCDate();

	for (const win of THEME_WINDOWS) {
		if (isInDateWindow(month, day, win.start, win.end)) {
			return win.id;
		}
	}
	return DEFAULT_THEME_ID;
}

/** Year displayed in the New Year theme (Dec uses next calendar year). */
export function getUpcomingYear(date) {
	const month = date.getUTCMonth() + 1;
	const year = date.getUTCFullYear();
	return month === 12 ? year + 1 : year;
}

/** Resolves the full frozen theme descriptor for a given Date and optional override. */
export function resolveTheme(date, forcedThemeId = null) {
	const id = forcedThemeId ?? detectTheme(date);
	if (!VALID_THEME_IDS.includes(id)) {
		throw new Error(`Unknown theme "${id}". Valid: ${VALID_THEME_IDS.join(', ')}`);
	}
	return createThemeDescriptor(id, {
		year: date.getUTCFullYear(),
		upcomingYear: getUpcomingYear(date),
	});
}
