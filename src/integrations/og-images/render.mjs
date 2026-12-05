// Open Graph card renderer (1200×630 JPEG), Node only: runs at build time.
// satori lays out the text, badge and gradient as an SVG (text becomes paths,
// so no fonts are needed on the build machine); sharp crops the photo, lays
// the SVG over it and encodes the JPEG.
//
// Two layouts share one look (full-bleed photo, forest-green scrim, white
// Fraunces type):
//   "page" – every page: brand row on top, orange pill + title bottom-left.
//   "home" – the bare domain: big centred badge, name, pill and tagline.
import { readFile } from "node:fs/promises";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import satori from "satori";
import sharp from "sharp";

export const OG_WIDTH = 1200;
export const OG_HEIGHT = 630;

const root = fileURLToPath(new URL("../../../", import.meta.url));
const require = createRequire(import.meta.url);
const fontFile = (pkg, file) => readFile(require.resolve(`@fontsource/${pkg}/files/${file}`));

// Brand palette (src/styles/theme.css, light mode).
const C = {
	forestDeep: "#012a1d",
	accent: "#e8930c",
	white: "#ffffff",
};
const forest = (a) => `rgba(1, 42, 29, ${a})`;
const PAD_X = 64;
const INNER = OG_WIDTH - PAD_X * 2;

let assetsPromise;
function loadAssets() {
	assetsPromise ??= (async () => {
		const [fr600, fr700, in500, in600, badge] = await Promise.all([
			fontFile("fraunces", "fraunces-latin-600-normal.woff2"),
			fontFile("fraunces", "fraunces-latin-700-normal.woff2"),
			fontFile("inter", "inter-latin-500-normal.woff2"),
			fontFile("inter", "inter-latin-600-normal.woff2"),
			// The round badge only: the logo's dark wordmark below it would be
			// lost on a photo, so the card sets the name in its own type.
			// (Two passes: sharp would otherwise trim before extracting.)
			sharp(`${root}public/brand/rasamala-logo.png`)
				.extract({ left: 0, top: 0, width: 2000, height: 1290 })
				.toBuffer()
				.then((top) =>
					sharp(top)
						.trim()
						.resize(320, 320, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
						.png()
						.toBuffer(),
				),
		]);
		return {
			fonts: [
				{ name: "Fraunces", data: fr600, weight: 600, style: "normal" },
				{ name: "Fraunces", data: fr700, weight: 700, style: "normal" },
				{ name: "Inter", data: in500, weight: 500, style: "normal" },
				{ name: "Inter", data: in600, weight: 600, style: "normal" },
			],
			badge: `data:image/png;base64,${badge.toString("base64")}`,
		};
	})();
	return assetsPromise;
}

// Tiny element helper: h(style, ...children) → satori div. satori defaults
// to content-box (a padded 1200 px box renders wider), so every node is
// border-box like the site's CSS.
const h = (style, ...children) => ({
	type: "div",
	props: {
		style: { display: "flex", boxSizing: "border-box", ...style },
		children: children.flat().filter(Boolean),
	},
});
const img = (src, style) => ({ type: "img", props: { src, style } });
const shadow = "0 2px 12px rgba(0, 0, 0, 0.45)";

/** The badge on a white disc, so its dark-green edge reads on any photo. */
const badgeDisc = (badge, size, ring) =>
	h(
		{
			width: size,
			height: size,
			padding: ring,
			borderRadius: size / 2,
			backgroundColor: C.white,
			boxShadow: "0 4px 18px rgba(0, 0, 0, 0.35)",
		},
		img(badge, { width: size - ring * 2, height: size - ring * 2 }),
	);

const pill = (text, fontSize, padding) =>
	h(
		{
			backgroundColor: C.accent,
			color: C.forestDeep,
			fontWeight: 600,
			fontSize,
			letterSpacing: 2,
			textTransform: "uppercase",
			padding,
			borderRadius: 999,
		},
		text,
	);

/** Title size steps down for long titles so they stay on two lines. */
const titleSize = (title) => (title.length > 34 ? 64 : title.length > 20 ? 76 : 92);

// ── "page": brand row on top, pill + title bottom-left ─────────────────────
function pageOverlay(card, { badge }) {
	return h(
		{
			width: OG_WIDTH,
			height: OG_HEIGHT,
			flexDirection: "column",
			justifyContent: "space-between",
			padding: `44px ${PAD_X}px 60px`,
			backgroundImage: `linear-gradient(to top, ${forest(0.92)} 0%, ${forest(0.6)} 38%, ${forest(0)} 68%), linear-gradient(to bottom, ${forest(0.6)} 0%, ${forest(0)} 30%)`,
			fontFamily: "Inter",
			color: C.white,
		},
		h(
			{ alignItems: "center", justifyContent: "space-between", width: INNER },
			h(
				{ alignItems: "center", gap: 18 },
				badgeDisc(badge, 84, 5),
				h({ fontFamily: "Fraunces", fontWeight: 600, fontSize: 36, textShadow: shadow }, "Pondok Rasamala"),
			),
			h({ fontWeight: 500, fontSize: 24, textShadow: shadow }, "pondokrasamala.com"),
		),
		h(
			{ flexDirection: "column", alignItems: "flex-start", gap: 18, width: INNER },
			card.eyebrow && pill(card.eyebrow, 22, "8px 18px"),
			h(
				{
					fontFamily: "Fraunces",
					fontWeight: 700,
					fontSize: titleSize(card.title),
					lineHeight: 1.04,
					letterSpacing: -1.5,
					maxWidth: 1000,
					textShadow: "0 2px 20px rgba(0, 0, 0, 0.3)",
				},
				card.title,
			),
		),
	);
}

// ── "home": everything centred around a large badge ────────────────────────
function homeOverlay(card, { badge }) {
	return h(
		{
			width: OG_WIDTH,
			height: OG_HEIGHT,
			flexDirection: "column",
			alignItems: "center",
			justifyContent: "center",
			padding: `0 ${PAD_X}px`,
			backgroundImage: `linear-gradient(to bottom, ${forest(0.55)} 0%, ${forest(0.7)} 55%, ${forest(0.9)} 100%)`,
			fontFamily: "Inter",
			color: C.white,
			textAlign: "center",
		},
		badgeDisc(badge, 156, 8),
		h(
			{
				marginTop: 26,
				fontFamily: "Fraunces",
				fontWeight: 700,
				fontSize: 92,
				lineHeight: 1,
				letterSpacing: -1.5,
				textShadow: "0 2px 20px rgba(0, 0, 0, 0.3)",
			},
			card.title,
		),
		card.eyebrow && h({ marginTop: 24 }, pill(card.eyebrow, 22, "8px 20px")),
		card.subtitle &&
			h({ marginTop: 22, fontWeight: 500, fontSize: 28, opacity: 0.92, textShadow: shadow }, card.subtitle),
	);
}

const LAYOUTS = { page: pageOverlay, home: homeOverlay };

/** CSS object-position ("center", "50% 30%", "top") → sharp crop position. */
function sharpPosition(position = "center") {
	const p = position.trim().toLowerCase();
	if (["top", "bottom", "left", "right", "center", "centre"].includes(p)) return p;
	const y = p.startsWith("50% ") ? Number.parseFloat(p.split(" ")[1]) : Number.NaN;
	if (y < 40) return "top";
	if (y > 60) return "bottom";
	return "attention";
}

/**
 * @param {object} card
 * @param {string} card.photo       absolute path to the source photo
 * @param {string} [card.position]  CSS object-position from the photo manifest
 * @param {string} card.title       e.g. "Villa Ilegole"
 * @param {string} [card.eyebrow]   orange pill, e.g. "Villa"
 * @param {string} [card.subtitle]  home layout only: one line under the pill
 * @param {"page"|"home"} [card.layout]
 * @returns {Promise<Buffer>} JPEG bytes
 */
export async function renderCard(card) {
	const assets = await loadAssets();
	const overlay = LAYOUTS[card.layout ?? "page"];
	const [photo, svg] = await Promise.all([
		sharp(card.photo)
			.resize(OG_WIDTH, OG_HEIGHT, { fit: "cover", position: sharpPosition(card.position) })
			.toBuffer(),
		satori(overlay(card, assets), { width: OG_WIDTH, height: OG_HEIGHT, fonts: assets.fonts }),
	]);
	return sharp(photo)
		.composite([{ input: Buffer.from(svg), left: 0, top: 0 }])
		.jpeg({ quality: 82, mozjpeg: true })
		.toBuffer();
}
