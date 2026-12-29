/**
 * Pure SVG rendering functions for GitHub profile hero, stack graphic,
 * and footer assets. All dynamic text is XML-escaped to guarantee valid SVG.
 */

export function escapeXml(value) {
	return String(value)
		.replace(/&/g, '&amp;')
		.replace(/</g, '&lt;')
		.replace(/>/g, '&gt;')
		.replace(/"/g, '&quot;');
}

/**
 * Animated geometric emblem (orbital ring + minimalist code chevron)
 * positioned next to the heading so the brand mark feels alive.
 */
function renderAnimatedLogo(p) {
	return `
    <g transform="translate(48, 72)">
      <!-- Soft outer glow -->
      <circle cx="24" cy="24" r="24" fill="${p.accent}" fill-opacity="0.10">
        <animate attributeName="r" values="22;27;22" dur="4.2s" repeatCount="indefinite"/>
        <animate attributeName="fill-opacity" values="0.08;0.18;0.08" dur="4.2s" repeatCount="indefinite"/>
      </circle>

      <!-- Container square with subtle rounded corners -->
      <rect x="4" y="4" width="40" height="40" rx="10" fill="${p.cardBg}" stroke="${p.accent}" stroke-opacity="0.45" stroke-width="1.2"/>

      <!-- Orbiting arc -->
      <circle cx="24" cy="24" r="23" fill="none" stroke="${p.accentSoft}" stroke-opacity="0.55" stroke-width="1.2" stroke-dasharray="18 128" stroke-linecap="round">
        <animateTransform attributeName="transform" type="rotate" from="0 24 24" to="360 24 24" dur="7s" repeatCount="indefinite"/>
      </circle>

      <!-- Floating monogram: >_ -->
      <g>
        <animateTransform attributeName="transform" type="translate" values="0 0; 0 -1.5; 0 0" dur="3.4s" calcMode="spline" keyTimes="0;0.5;1" keySplines="0.42 0 0.58 1;0.42 0 0.58 1" repeatCount="indefinite"/>
        <path d="M15 17.5 L22.5 24 L15 30.5" fill="none" stroke="${p.accent}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
        <rect x="25.5" y="28" width="9" height="2.6" rx="1.2" fill="${p.textMain1}">
          <animate attributeName="opacity" values="1;0.15;1" dur="1.3s" repeatCount="indefinite"/>
        </rect>
      </g>
    </g>`;
}

/** Ambient falling particles & subtle geometric motion for default theme. */
function renderDefaultDecor(p) {
	const drops = [
		{ x: 430, r: 1.5, dur: '8.5s', delay: '0s', op: '0.38' },
		{ x: 505, r: 1.2, dur: '10.2s', delay: '1.8s', op: '0.28' },
		{ x: 572, r: 1.8, dur: '7.6s', delay: '0.9s', op: '0.45' },
		{ x: 602, r: 1.1, dur: '11.4s', delay: '2.7s', op: '0.26' },
		{ x: 874, r: 1.4, dur: '9.2s', delay: '0.4s', op: '0.35' },
	];

	return `
    <g fill="${p.accentSoft}">
      ${drops
				.map(
					(d) => `<g>
        <animateTransform attributeName="transform" type="translate" values="${d.x} -12; ${d.x - 18} 232" dur="${d.dur}" begin="${d.delay}" repeatCount="indefinite"/>
        <circle cx="0" cy="0" r="${d.r}" opacity="${d.op}">
          <animate attributeName="opacity" values="0;${d.op};${d.op};0" keyTimes="0;0.15;0.82;1" dur="${d.dur}" begin="${d.delay}" repeatCount="indefinite"/>
        </circle>
      </g>`,
				)
				.join('\n      ')}
    </g>
    <g stroke="${p.accent}" stroke-opacity="0.22" stroke-width="1" fill="none">
      <circle cx="566" cy="54" r="10">
        <animate attributeName="r" values="6;24;30" dur="4.8s" repeatCount="indefinite"/>
        <animate attributeName="stroke-opacity" values="0.35;0.10;0" dur="4.8s" repeatCount="indefinite"/>
      </circle>
    </g>`;
}

/** Smooth golden sparks, falling confetti dots, and expanding starbursts. */
function renderNewYearDecor(p) {
	const falling = [
		{ x: 420, dx: -22, r: 1.8, dur: '7.2s', delay: '0s', fill: p.accent, op: '0.75' },
		{ x: 472, dx: 18, r: 1.4, dur: '8.8s', delay: '1.1s', fill: p.accentSoft, op: '0.62' },
		{ x: 525, dx: -16, r: 2.0, dur: '6.6s', delay: '2.0s', fill: p.glow2, op: '0.55' },
		{ x: 562, dx: 14, r: 1.3, dur: '9.4s', delay: '0.5s', fill: p.accentSoft, op: '0.70' },
		{ x: 598, dx: -20, r: 1.7, dur: '7.8s', delay: '3.1s', fill: p.accent, op: '0.68' },
		{ x: 345, dx: 24, r: 1.2, dur: '10.0s', delay: '1.6s', fill: p.accentSoft, op: '0.45' },
		{ x: 874, dx: -18, r: 1.8, dur: '7.4s', delay: '0.8s', fill: p.accent, op: '0.72' },
		{ x: 886, dx: -10, r: 1.2, dur: '9.1s', delay: '2.5s', fill: p.glow2, op: '0.50' },
	];

	return `
    <!-- Falling golden confetti / sparks with smooth horizontal drift -->
    <g>
      ${falling
				.map(
					(f) => `<g>
        <animateTransform attributeName="transform" type="translate" values="${f.x} -10; ${f.x + f.dx} 112; ${f.x - f.dx * 0.4} 234" keyTimes="0;0.5;1" calcMode="spline" keySplines="0.4 0 0.6 1;0.4 0 0.6 1" dur="${f.dur}" begin="${f.delay}" repeatCount="indefinite"/>
        <circle cx="0" cy="0" r="${f.r}" fill="${f.fill}" opacity="0">
          <animate attributeName="opacity" values="0;${f.op};${f.op};0" keyTimes="0;0.15;0.82;1" dur="${f.dur}" begin="${f.delay}" repeatCount="indefinite"/>
        </circle>
      </g>`,
				)
				.join('\n      ')}
    </g>

    <!-- Minimalist fireworks / starburst rings -->
    <g transform="translate(566, 52)">
      <circle r="2" fill="none" stroke="${p.accent}" stroke-width="1.3">
        <animate attributeName="r" values="2;26;32" dur="3.8s" repeatCount="indefinite"/>
        <animate attributeName="opacity" values="0.85;0.25;0" dur="3.8s" repeatCount="indefinite"/>
      </circle>
      <path d="M0 -9 L1.8 -1.8 L9 0 L1.8 1.8 L0 9 L-1.8 1.8 L-9 0 L-1.8 -1.8 Z" fill="${p.accent}">
        <animateTransform attributeName="transform" type="scale" values="0.7;1.2;0.7" dur="3.1s" repeatCount="indefinite"/>
        <animate attributeName="opacity" values="0.95;0.3;0.95" dur="3.1s" repeatCount="indefinite"/>
      </path>
    </g>

    <g transform="translate(522, 88)">
      <circle r="1.5" fill="none" stroke="${p.glow2}" stroke-width="1.1">
        <animate attributeName="r" values="1.5;18;22" dur="4.2s" begin="1.4s" repeatCount="indefinite"/>
        <animate attributeName="opacity" values="0.7;0.2;0" dur="4.2s" begin="1.4s" repeatCount="indefinite"/>
      </circle>
      <path d="M0 -5 L1 -1 L5 0 L1 1 L0 5 L-1 1 L-5 0 L-1 -1 Z" fill="${p.accentSoft}">
        <animate attributeName="opacity" values="0.35;1;0.35" dur="2.5s" repeatCount="indefinite"/>
      </path>
    </g>

    <g transform="translate(866, 192)">
      <path d="M0 -5 L1 -1 L5 0 L1 1 L0 5 L-1 1 L-5 0 L-1 -1 Z" fill="${p.accent}">
        <animate attributeName="opacity" values="0.85;0.25;0.85" dur="3.0s" repeatCount="indefinite"/>
      </path>
    </g>`;
}

/** Multi-layer snowfall with parallax sizes and sinusoidal horizontal sway. */
function renderChristmasDecor(p) {
	const flakes = [
		{ x: 260, dx: 18, r: 1.2, dur: '11.5s', delay: '2.2s', op: '0.32' },
		{ x: 350, dx: -14, r: 1.8, dur: '8.6s', delay: '0.5s', op: '0.55' },
		{ x: 418, dx: 22, r: 2.3, dur: '7.4s', delay: '1.9s', op: '0.68' },
		{ x: 482, dx: -18, r: 1.5, dur: '9.8s', delay: '0s', op: '0.45' },
		{ x: 536, dx: 16, r: 2.5, dur: '6.8s', delay: '3.1s', op: '0.72' },
		{ x: 582, dx: -20, r: 1.4, dur: '10.6s', delay: '1.1s', op: '0.42' },
		{ x: 604, dx: 12, r: 1.9, dur: '8.2s', delay: '2.7s', op: '0.58' },
		{ x: 862, dx: -15, r: 2.1, dur: '7.9s', delay: '0.9s', op: '0.60' },
		{ x: 884, dx: 12, r: 1.3, dur: '10.2s', delay: '3.4s', op: '0.36' },
	];

	return `
    <g fill="${p.textMain1}">
      ${flakes
				.map(
					(f) => `<g>
        <animateTransform attributeName="transform" type="translate" values="${f.x} -12; ${f.x + f.dx} 76; ${f.x - f.dx * 0.6} 152; ${f.x + f.dx * 0.3} 232" keyTimes="0;0.33;0.66;1" calcMode="spline" keySplines="0.45 0 0.55 1;0.45 0 0.55 1;0.45 0 0.55 1" dur="${f.dur}" begin="${f.delay}" repeatCount="indefinite"/>
        <circle cx="0" cy="0" r="${f.r}" opacity="0">
          <animate attributeName="opacity" values="0;${f.op};${f.op};0" keyTimes="0;0.12;0.86;1" dur="${f.dur}" begin="${f.delay}" repeatCount="indefinite"/>
        </circle>
      </g>`,
				)
				.join('\n      ')}
    </g>
    <g transform="translate(576, 56)" opacity="0.88">
      <path d="M0 -8 L1.8 -1.8 L8 0 L1.8 1.8 L0 8 L-1.8 1.8 L-8 0 L-1.8 -1.8 Z" fill="#fbbf24">
        <animateTransform attributeName="transform" type="scale" values="0.85;1.15;0.85" dur="2.9s" repeatCount="indefinite"/>
      </path>
      <circle cx="18" cy="-14" r="2.2" fill="${p.accentSoft}"/>
      <circle cx="-16" cy="10" r="2" fill="${p.accent}"/>
    </g>`;
}

/** Crescent moon, drifting violet/amber embers, and subtle night motion. */
function renderHalloweenDecor(p) {
	const embers = [
		{ x: 468, dx: 16, r: 1.6, dur: '8.4s', delay: '0s', fill: p.accent },
		{ x: 528, dx: -14, r: 1.4, dur: '9.6s', delay: '1.8s', fill: p.accentSoft },
		{ x: 586, dx: 12, r: 1.8, dur: '7.5s', delay: '0.9s', fill: p.accent },
		{ x: 874, dx: -16, r: 1.4, dur: '8.9s', delay: '2.3s', fill: p.accentSoft },
	];

	return `
    <g>
      ${embers
				.map(
					(e) => `<g>
        <animateTransform attributeName="transform" type="translate" values="${e.x} 230; ${e.x + e.dx} 110; ${e.x - e.dx * 0.5} -10" dur="${e.dur}" begin="${e.delay}" repeatCount="indefinite"/>
        <circle cx="0" cy="0" r="${e.r}" fill="${e.fill}" opacity="0">
          <animate attributeName="opacity" values="0;0.65;0.4;0" keyTimes="0;0.2;0.75;1" dur="${e.dur}" begin="${e.delay}" repeatCount="indefinite"/>
        </circle>
      </g>`,
				)
				.join('\n      ')}
    </g>
    <g transform="translate(568, 56)" opacity="0.9">
      <circle cx="0" cy="0" r="18" fill="${p.accentSoft}" fill-opacity="0.16">
        <animate attributeName="r" values="16;22;16" dur="4.2s" repeatCount="indefinite"/>
      </circle>
      <path d="M4 -11 A11 11 0 1 0 4 11 A8.5 8.5 0 1 1 4 -11 Z" fill="${p.accent}"/>
      <circle cx="-22" cy="-10" r="1.4" fill="${p.accentSoft}">
        <animate attributeName="opacity" values="0.9;0.25;0.9" dur="2.6s" repeatCount="indefinite"/>
      </circle>
      <path d="M-40 12 Q-35 7 -30 11 Q-25 7 -20 12 Q-25 10 -30 14 Q-35 10 -40 12 Z" fill="${p.textMain3}" opacity="0.65">
        <animateTransform attributeName="transform" type="translate" values="-24 0; 18 -10; -24 0" dur="9s" repeatCount="indefinite"/>
      </path>
    </g>`;
}

const DECORATORS = Object.freeze({
	default: renderDefaultDecor,
	newyear: renderNewYearDecor,
	christmas: renderChristmasDecor,
	halloween: renderHalloweenDecor,
});

function renderSeasonalDecor(themeId, palette) {
	const renderer = DECORATORS[themeId];
	return renderer ? renderer(palette) : '';
}

export function buildHeroSvg(theme, mode) {
	const p = theme[mode];
	const decor = renderSeasonalDecor(theme.id, p);
	const badgeWidth = Math.max(166, Math.round(theme.badgeText.length * 7.1 + 42));

	return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 220" width="900" height="220" fill="none">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="900" y2="220" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="${p.bg1}"/>
      <stop offset="55%" stop-color="${p.bg2}"/>
      <stop offset="100%" stop-color="${p.bg3}"/>
    </linearGradient>

    <radialGradient id="glow-a" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(185 58) rotate(22) scale(360 165)">
      <stop offset="0%" stop-color="${p.glow1}" stop-opacity="${mode === 'dark' ? '0.26' : '0.18'}"/>
      <stop offset="55%" stop-color="${p.glow1}" stop-opacity="${mode === 'dark' ? '0.08' : '0.05'}"/>
      <stop offset="100%" stop-color="${p.glow1}" stop-opacity="0"/>
    </radialGradient>

    <radialGradient id="glow-b" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(770 180) rotate(-18) scale(280 130)">
      <stop offset="0%" stop-color="${p.glow2}" stop-opacity="${mode === 'dark' ? '0.16' : '0.12'}"/>
      <stop offset="100%" stop-color="${p.glow2}" stop-opacity="0"/>
    </radialGradient>

    <linearGradient id="border-grad" x1="0" y1="0" x2="900" y2="0" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="${p.accent}" stop-opacity="${p.borderStartOpacity}"/>
      <stop offset="40%" stop-color="${p.cardBorder}" stop-opacity="${p.borderMidOpacity}"/>
      <stop offset="100%" stop-color="${p.accentSoft}" stop-opacity="0.22"/>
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

    <linearGradient id="shimmer" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="${p.accent}" stop-opacity="0"/>
      <stop offset="50%" stop-color="${p.accentSoft}" stop-opacity="0.85"/>
      <stop offset="100%" stop-color="${p.accent}" stop-opacity="0"/>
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
    <g transform="translate(48, 32)">
      <rect x="0" y="0" width="${badgeWidth}" height="24" rx="4" fill="${p.accent}" fill-opacity="${mode === 'dark' ? '0.12' : '0.10'}" stroke="${p.accent}" stroke-opacity="0.38" stroke-width="1"/>
      <circle cx="13" cy="12" r="3" fill="${p.accent}">
        <animate attributeName="opacity" values="1;0.35;1" dur="2.2s" repeatCount="indefinite"/>
      </circle>
      <text x="24" y="15.5" font-family="ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace" font-size="10.2" font-weight="600" letter-spacing="0.07em" fill="${p.accentLight}">${escapeXml(theme.badgeText)}</text>
    </g>

    ${renderAnimatedLogo(p)}

    <text x="110" y="110" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Inter, Helvetica, Arial, sans-serif" font-size="42" font-weight="700" letter-spacing="-0.035em" fill="url(#name-grad)">Sebastián Muñoz</text>

    <rect x="110" y="123" width="176" height="2" rx="1" fill="url(#accent-line)"/>

    <text x="48" y="156" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Inter, Helvetica, Arial, sans-serif" font-size="15.5" font-weight="400" fill="${p.textSub}">Ingeniero en Informática · Backend, Datos &amp; Calidad de Software</text>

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

    <g transform="translate(618, 36)">
      <rect width="234" height="148" rx="10" fill="${p.cardBg}" fill-opacity="${mode === 'dark' ? '0.88' : '0.94'}" stroke="${p.cardBorder}" stroke-opacity="${p.cardBorderOpacity}" stroke-width="1"/>
      <line x1="0" y1="28" x2="234" y2="28" stroke="${p.cardBorder}" stroke-opacity="0.08" stroke-width="1"/>
      <circle cx="15" cy="14" r="3" fill="${mode === 'dark' ? '#3f3f46' : '#d4d4d8'}"/>
      <circle cx="26" cy="14" r="3" fill="${mode === 'dark' ? '#3f3f46' : '#d4d4d8'}"/>
      <circle cx="37" cy="14" r="3" fill="${p.accent}" fill-opacity="0.9">
        <animate attributeName="opacity" values="1;0.4;1" dur="2.6s" repeatCount="indefinite"/>
      </circle>
      <text x="220" y="17.5" text-anchor="end" font-family="ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace" font-size="9.5" fill="${p.footerText}">profile.ts</text>

      <g font-family="ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace" font-size="11">
        <text x="16" y="52" fill="${p.accent}">const</text>
        <text x="56" y="52" fill="${p.textMain1}">profile</text>
        <text x="108" y="52" fill="${p.footerText}">= {</text>

        <text x="28" y="74" fill="${p.textSub}">focus:</text>
        <text x="74" y="74" fill="${p.accentLight}">${escapeXml(theme.codeFocus)}</text>
        <text x="191" y="74" fill="${p.footerText}">,</text>

        <text x="28" y="94" fill="${p.textSub}">lang:</text>
        <text x="68" y="94" fill="${p.accentLight}">"ES / EN"</text>
        <text x="131" y="94" fill="${p.footerText}">,</text>

        <text x="28" y="114" fill="${p.textSub}">status:</text>
        <text x="80" y="114" fill="${p.accentLight}">${escapeXml(theme.codeStatus)}</text>

        <text x="16" y="134" fill="${p.footerText}">};</text>
      </g>
    </g>

    <!-- Bottom animated shimmer hairline -->
    <rect x="-220" y="218" width="220" height="2" fill="url(#shimmer)">
      <animate attributeName="x" values="-220;940" dur="5.8s" repeatCount="indefinite"/>
    </rect>
  </g>

  <rect x="0.5" y="0.5" width="899" height="219" rx="16" stroke="url(#border-grad)" stroke-width="1"/>
</svg>
`;
}

/**
 * Self-contained animated horizontal bar chart for core engineering domains.
 * Renders cleanly in both GitHub dark and light themes with zero external APIs.
 */
export function buildStackSvg(theme, mode) {
	const p = theme[mode];
	const bars = [
		{ label: 'Backend & APIs', detail: 'TypeScript · Python · Django · REST', pct: 88 },
		{ label: 'Datos & BI', detail: 'SQL · Modelado · Analítica · KPIs', pct: 82 },
		{ label: 'Infra & QA', detail: 'Docker · Testing · GitHub · CI/CD', pct: 74 },
		{ label: 'Mobile & Sistemas', detail: 'Kotlin · Flutter · Go · AOSP', pct: 62 },
	];

	const trackW = 460;
	const startX = 206;

	return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 184" width="900" height="184" fill="none">
  <defs>
    <linearGradient id="sbg" x1="0" y1="0" x2="900" y2="184" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="${p.bg1}"/>
      <stop offset="100%" stop-color="${p.bg2}"/>
    </linearGradient>
    <linearGradient id="bar" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="${p.accent}"/>
      <stop offset="100%" stop-color="${p.accentSoft}"/>
    </linearGradient>
    <clipPath id="sclip">
      <rect x="0.5" y="0.5" width="899" height="183" rx="12"/>
    </clipPath>
  </defs>

  <g clip-path="url(#sclip)">
    <rect width="900" height="184" fill="url(#sbg)"/>
    <text x="28" y="29" font-family="ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace" font-size="10.5" font-weight="600" letter-spacing="0.09em" fill="${p.accentLight}">DOMINIO TÉCNICO · PERFIL DE INGENIERÍA</text>
    <text x="872" y="29" text-anchor="end" font-family="ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace" font-size="9.5" letter-spacing="0.06em" fill="${p.footerText}">${escapeXml(theme.id.toUpperCase())}</text>
    <line x1="28" y1="40" x2="872" y2="40" stroke="${p.cardBorder}" stroke-opacity="0.10" stroke-width="1"/>

    ${bars
			.map((b, i) => {
				const y = 64 + i * 30;
				const fillW = Math.round((trackW * b.pct) / 100);
				return `<g>
      <text x="28" y="${y + 4}" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Inter, Helvetica, Arial, sans-serif" font-size="12.5" font-weight="600" fill="${p.textMain1}">${escapeXml(b.label)}</text>
      <rect x="${startX}" y="${y - 4}" width="${trackW}" height="8" rx="4" fill="${p.chipBg}" stroke="${p.chipBorder}" stroke-width="1"/>
      <rect x="${startX}" y="${y - 4}" width="${fillW}" height="8" rx="4" fill="url(#bar)">
        <animate attributeName="width" from="0" to="${fillW}" dur="1.1s" begin="${(i * 0.12).toFixed(2)}s" calcMode="spline" keySplines="0.22 1 0.36 1" fill="freeze"/>
      </rect>
      <text x="${startX + trackW + 18}" y="${y + 4}" font-family="ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace" font-size="10.2" fill="${p.textSub}">${escapeXml(b.detail)}</text>
    </g>`;
			})
			.join('\n    ')}
  </g>

  <rect x="0.5" y="0.5" width="899" height="183" rx="12" stroke="${p.cardBorder}" stroke-opacity="${p.cardBorderOpacity}" stroke-width="1"/>
</svg>
`;
}

export function buildFooterSvg(theme, mode) {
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
  <text x="450" y="34" text-anchor="middle" font-family="ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace" font-size="10.5" letter-spacing="0.09em" fill="${p.footerText}">${escapeXml(theme.footerNote)}</text>
</svg>
`;
}
