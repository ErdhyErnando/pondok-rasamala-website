import { aboutHero } from "../data/about";
import { attractionsHero } from "../data/attractions";
import { campsite } from "../data/campsite";
import { galleryItems } from "../data/gallery-items";
import { glamping } from "../data/glamping";
import { packages } from "../data/packages";
import { villas } from "../data/villas";
import { SITE } from "./constants";
import { getStrings, type Locale } from "./i18n";
import type { Photo } from "./photos";

/** Open Graph share card. Base.astro writes it into a marker meta tag on
 *  prerendered pages; the og-images integration (src/integrations/og-images)
 *  renders it to a 1200×630 JPEG after the build and strips the marker. */
export interface OgCard {
	/** "page": brand row + pill + title. "home": centred badge layout. */
	layout: "page" | "home";
	/** Orange pill above the title, e.g. "Villa". */
	eyebrow?: string;
	title: string;
	/** Home layout only: one line under the pill. */
	subtitle?: string;
	photo: Photo;
}

export const OG_WIDTH = 1200;
export const OG_HEIGHT = 630;
/** Marker meta name; the integration matches it exactly. */
export const OG_MARKER = "x-og-card";

const villaHero = (slug: string) => villas.find((v) => v.slug === slug)!.hero;

/** Same photo the home hero opens on. */
const homePhoto = villaHero("cendana");
const defaultPhoto = aboutHero;

/** Path without the /en prefix and slashes: "/en/villa/" → "villa", "/" → "". */
const bare = (path: string) =>
	path.replace(/^\/en(?=\/|$)/, "").replace(/^\/+|\/+$/g, "");

/** Served path of a page's card: "/" → "/og/index.jpg",
 *  "/en/type-ilegole/" → "/og/en/type-ilegole.jpg". */
export function ogImagePath(path: string): string {
	const slug = path.replace(/^\/+|\/+$/g, "");
	return `/og/${slug || "index"}.jpg`;
}

/** Card for any page from its URL: section label from the nav strings as the
 *  pill, the page title as the title, a fitting photo per section. Pages with
 *  their own subject (stay, package, post) override fields via Base's `og`. */
export function defaultOgCard(path: string, locale: Locale, title: string): OgCard {
	const nav = getStrings(locale).nav;
	const en = locale === "en";
	const section = bare(path).split("/")[0];

	if (section === "") {
		return {
			layout: "home",
			title: SITE.name,
			eyebrow: en ? "Countryside Nature Retreat" : SITE.tagline,
			subtitle: en
				? "Villas, glamping & camping at the foot of Mount Salak, Bogor"
				: "Villa, glamping & camping di kaki Gunung Salak, Bogor",
			photo: homePhoto,
		};
	}

	const sections: Record<string, { eyebrow: string; photo: Photo }> = {
		villa: { eyebrow: nav.villa, photo: villaHero("kiriung") },
		glamping: { eyebrow: nav.glamping, photo: glamping[0].hero },
		campsite: { eyebrow: nav.campsite, photo: campsite.hero },
		package: { eyebrow: nav.packages, photo: packages[0].hero },
		attractions: { eyebrow: nav.attractions, photo: attractionsHero },
		gallery: { eyebrow: nav.gallery, photo: galleryItems.find((g) => g.photo)?.photo ?? defaultPhoto },
		"about-us": { eyebrow: nav.about, photo: aboutHero },
		location: { eyebrow: nav.location, photo: attractionsHero },
		"contact-us": { eyebrow: nav.contact, photo: homePhoto },
		blog: { eyebrow: nav.blog, photo: defaultPhoto },
	};
	const match = sections[section];
	return {
		layout: "page",
		eyebrow: match?.eyebrow,
		title,
		photo: match?.photo ?? defaultPhoto,
	};
}
