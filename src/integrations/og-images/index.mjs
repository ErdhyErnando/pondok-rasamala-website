// Astro integration: per-page Open Graph cards, generated after the build.
//
// Base.astro writes each prerendered page's card into a marker
// <meta name="x-og-card" content="{json}"> (see src/lib/og.ts) and points
// og:image at /og/<page>.jpg. Once the build is done this hook reads every
// marker, renders the JPEGs into the client output with ./render.mjs, and
// removes the marker, so it never ships.
//
// Runs here rather than in a prerendered endpoint because the Cloudflare
// adapter prerenders in workerd, where sharp (photo crop + JPEG) cannot run.
import { mkdir, readdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const MARKER = /<meta name="x-og-card" content="([^"]*)"\s*\/?>/;
const PHOTOS = fileURLToPath(new URL("../../assets/photos/", import.meta.url));
const CONCURRENCY = 4;

const decode = (s) =>
	s
		.replace(/&quot;/g, '"')
		.replace(/&#39;|&#x27;/g, "'")
		.replace(/&lt;/g, "<")
		.replace(/&gt;/g, ">")
		.replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
		.replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(Number.parseInt(n, 16)))
		.replace(/&amp;/g, "&");

async function* htmlFiles(dir) {
	for (const entry of await readdir(dir, { withFileTypes: true })) {
		const path = join(dir, entry.name);
		if (entry.isDirectory()) yield* htmlFiles(path);
		else if (entry.name.endsWith(".html")) yield path;
	}
}

/** @returns {import("astro").AstroIntegration} */
export default function ogImages() {
	return {
		name: "og-images",
		hooks: {
			"astro:build:done": async ({ dir, logger }) => {
				const started = performance.now();
				const outDir = fileURLToPath(dir);
				/** @type {Map<string, {card: object, from: string}>} */
				const cards = new Map();

				for await (const file of htmlFiles(outDir)) {
					const html = await readFile(file, "utf8");
					const match = html.match(MARKER);
					if (!match) continue;
					const card = JSON.parse(decode(match[1]));
					const seen = cards.get(card.out);
					if (seen && JSON.stringify(seen.card) !== JSON.stringify(card)) {
						throw new Error(`og-images: ${file} and ${seen.from} both want ${card.out} with different cards`);
					}
					cards.set(card.out, { card, from: file });
					await writeFile(file, html.replace(match[0], ""));
				}

				if (cards.size === 0) {
					logger.warn("no share-card markers found; og:image URLs will 404");
					return;
				}

				const { renderCard } = await import("./render.mjs");
				const queue = [...cards.values()].map(({ card }) => card);
				let totalBytes = 0;
				await Promise.all(
					Array.from({ length: CONCURRENCY }, async () => {
						for (let card = queue.shift(); card; card = queue.shift()) {
							const jpg = await renderCard({
								...card,
								photo: join(PHOTOS, `${card.photo}.webp`),
							});
							const target = join(outDir, card.out);
							await mkdir(dirname(target), { recursive: true });
							await writeFile(target, jpg);
							totalBytes += jpg.length;
						}
					}),
				);

				const secs = ((performance.now() - started) / 1000).toFixed(1);
				const avgKb = (totalBytes / cards.size / 1024).toFixed(0);
				logger.info(`${cards.size} share cards in ${secs}s (avg ${avgKb} KB)`);
			},
		},
	};
}
