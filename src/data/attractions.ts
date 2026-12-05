import { z } from "astro/zod";
import { photo, photoSchema } from "../lib/photos";

const text = z.object({ id: z.string().min(1), en: z.string().min(1) });

/** Nearby attractions. No distances (owner decision Day 4), description
 *  + visit tips only. Facts grounded in travel-blog research (see
 *  docs/day-4-copy.md); verify flags where second-hand. */
export const AttractionSchema = z.object({
	slug: z.string(),
	name: text,
	description: text, // 2–3 sentences
	tip: text, // 1–2 visit tips
	/** Undefined = no photo yet; the page shows a placeholder. */
	photo: photoSchema.optional(),
	/** Site name when the photo is borrowed, not ours. The page shows a small
	 *  "Foto dari <credit>" line under it. Drop it once we have our own photo. */
	credit: z.string().optional(),
});

export type Attraction = z.infer<typeof AttractionSchema>;

const T = (id: string, en: string) => ({ id, en });

/** Wide photo at the top of the attractions page (not a specific fall). */
export const attractionsHero = photo("activity/attractions-index-hero/01-sawah-terasering", {
	id: "Sawah berundak hijau di kaki bukit berhutan dengan beberapa rumah dan pohon kelapa di tengahnya.",
	en: "Green terraced rice fields at the foot of a forested hill, with a few houses and coconut palms among them.",
});

export const attractions = [
	{
		slug: "kawah-ratu",
		name: T("Kawah Ratu", "Kawah Ratu Crater"),
		description: T(
			"Kawah vulkanik aktif di lereng Gunung Salak dengan aliran sungai belerang biru muda. Trekking sekitar 6 jam pulang-pergi via jalur Curug Seribu menembus hutan dan lumpur, favorit pencinta alam yang staminanya fit.",
			"An active volcanic crater on Mount Salak's slopes with a pale-blue sulphur stream. The trek runs about 6 hours return via the Curug Seribu trail through forest and mud, a favourite for fit nature lovers.",
		),
		tip: T(
			"Mulai pagi hari, bawa masker untuk asap belerang, dan sewa pemandu lokal.",
			"Start early, bring a mask for sulphur fumes, and hire a local guide.",
		),
		photo: photo("activity/kawah-ratu/01-kawah-ratu", {
			id: "Aliran sungai belerang berwarna hijau pucat mengalir di antara bebatuan, dengan uap tebal naik dari lereng kawah.",
			en: "A pale green sulphur stream runs between boulders as thick steam rises from the crater slope.",
		}),
	},
	{
		slug: "curug-seribu",
		name: T("Curug Seribu", "Curug Seribu Waterfall"),
		description: T(
			"Air terjun tertinggi di Bogor (±100 m) di ketinggian 750–1.050 mdpl, dikelilingi pohon-pohon besar. Dari parkir, perjalanan kaki sekitar 1 jam, sepadan dengan dinding air raksasanya.",
			"Bogor's tallest waterfall (±100 m) at 750–1,050 m altitude, ringed by giant trees. About an hour on foot from parking, worth it for the giant water wall.",
		),
		tip: T(
			"Pakai sepatu anti-slip dan bawa baju ganti, cipratan airnya deras.",
			"Wear grippy shoes and bring a change of clothes, the spray is heavy.",
		),
		photo: photo("activity/curug-seribu/01-curug-seribu", {
			id: "Air terjun tinggi dan ramping jatuh dari tebing hijau di Curug Seribu, dikelilingi hutan lebat.",
			en: "A tall, slim waterfall drops from a green cliff at Curug Seribu, ringed by dense forest.",
		}),
		credit: "salsawisata.com",
	},
	{
		slug: "air-panas-ciparay",
		name: T("Air Panas Ciparay", "Ciparay Hot Springs"),
		description: T(
			"Pemandian air panas alami dari perut Gunung Salak, penutup sempurna setelah seharian trekking. Kolam-kolamnya berundak dengan suhu bertingkat dari hangat sampai panas.",
			"Natural hot springs from Mount Salak's belly, the perfect close after a trekking day. Terraced pools run from warm to properly hot.",
		),
		tip: T(
			"Paling nikmat malam hari; bawa handuk dan baju ganti.",
			"Best at night; bring a towel and a change of clothes.",
		),
		photo: photo("activity/air-panas-ciparay/01-air-panas-ciparay", {
			id: "Sungai berbatu mengalir di lembah berhutan dengan rumah-rumah kayu di tepinya, kawasan Air Panas Ciparay.",
			en: "A rocky river runs through a forested valley with timber houses on its bank, the Air Panas Ciparay area.",
		}),
		credit: "tempatwisata.pro",
	},
	{
		slug: "curug-goa-lumut",
		name: T("Curug Goa Lumut", "Goa Lumut Waterfall"),
		description: T(
			"Air terjun yang mengalir di dinding gua berlumut hijau, pemandangan paling magis di kawasan ini. Jalurnya menantang dengan bebatuan licin, cocok untuk petualang.",
			"A waterfall streaming down a green moss-covered cave wall, the area's most magical sight. The trail is challenging with slippery rocks, made for adventurers.",
		),
		tip: T(
			"Bebatuan sangat licin, wajib sepatu gunung dan pendamping.",
			"Rocks are very slippery, hiking shoes and a companion are a must.",
		),
		photo: photo("activity/curug-goa-lumut/01-goa-lumut", {
			id: "Air terjun ramping jatuh dari dinding tebing berlumut ke kolam kecil berwarna toska di tengah hutan.",
			en: "A slim waterfall drops down a mossy cliff face into a small turquoise pool in the forest.",
		}),
		credit: "sukabumiupdate.com",
	},
	{
		slug: "curug-ngumpet",
		name: T("Curug Ngumpet", "Curug Ngumpet Waterfall"),
		description: T(
			"Namanya berarti 'bersembunyi', curug yang tersembunyi di balik rimbun hutan Gunung Bunder dengan kolam alami yang jernih. Suasananya paling sepi di antara curug-curug sekitar resort.",
			"Its name means 'hidden', a waterfall tucked behind Gunung Bunder's dense forest with a clear natural pool. The quietest of the falls near the resort.",
		),
		tip: T(
			"Cocok untuk berendam santai; hindari akhir pekan bila mau sepi.",
			"Made for easy dips; avoid weekends if you want it empty.",
		),
		photo: photo("activity/curug-ngumpet/01-curug-ngumpet", {
			id: "Air terjun tinggi mengalir ke kolam kecil di hutan lebat, dengan papan penanda di tepinya.",
			en: "A tall waterfall streams into a small pool in dense forest, with a signboard at its edge.",
		}),
	},
	{
		slug: "curug-cigamea",
		name: T("Curug Cigamea", "Curug Cigamea Waterfall"),
		description: T(
			"Curug kembar dengan dua aliran berdampingan, spot foto favorit wisatawan Gunung Bunder. Aksesnya relatif mudah dibanding curug lain di kawasan ini.",
			"Twin falls with two side-by-side streams, Gunung Bunder visitors' favourite photo spot. Relatively easy access compared to other falls here.",
		),
		photo: photo("activity/curug-cigamea/01-curug-cigamea", {
			id: "Air terjun ramping jatuh di antara tebing berlumut, dengan bebatuan besar dan beberapa pengunjung kecil di dasarnya.",
			en: "A slim waterfall drops between mossy cliffs, with large boulders and a few small visitors at its foot.",
		}),
		tip: T(
			"Datang pagi untuk cahaya terbaik dan pengunjung paling sedikit.",
			"Come in the morning for the best light and fewest visitors.",
		),
	},
];

for (const a of attractions) AttractionSchema.parse(a);
export type AttractionRow = (typeof attractions)[number];
