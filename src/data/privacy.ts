import { SITE } from "../lib/constants";

/** Privacy policy copy (ID + EN) for /privacy/ and /en/privacy/.
 *  Modelled on the sibling Kasumi Resort policy, but written for what THIS
 *  site does: no accounts or forms, booking over WhatsApp, Cloudflare Web
 *  Analytics + Umami, click/scroll-to-load Google Map, theme choice in
 *  localStorage. Change the text here AND bump `privacyUpdated` below. */

export interface PrivacySection {
	heading: string;
	paragraphs: string[];
}

export interface PrivacyContent {
	title: string;
	meta: string;
	updatedLabel: string;
	updated: string;
	intro: string;
	sections: PrivacySection[];
	questions: string;
}

const email = SITE.email;

export const privacy: { id: PrivacyContent; en: PrivacyContent } = {
	id: {
		title: "Kebijakan Privasi",
		meta: "Kebijakan privasi Pondok Rasamala: data apa yang kami terima saat Anda memesan lewat WhatsApp, bagaimana kami memakainya, analitik situs, cookie, dan hak Anda.",
		updatedLabel: "Terakhir diperbarui",
		updated: "5 Desember 2026",
		intro:
			"Pondok Rasamala menghormati privasi Anda. Situs ini adalah halaman informasi: tidak ada akun, tidak ada formulir, dan tidak ada cookie pelacakan milik kami. Pemesanan dilakukan langsung lewat WhatsApp. Kebijakan ini menjelaskan data apa yang kami terima, apa yang diukur situs ini, dan bagaimana kami menjaganya.",
		sections: [
			{
				heading: "Data yang kami terima",
				paragraphs: [
					"Saat Anda memesan atau bertanya lewat WhatsApp, telepon, atau email, kami menerima data yang Anda kirim sendiri: nama, nomor telepon/WhatsApp, tanggal menginap yang diinginkan, jumlah tamu, dan isi pesan Anda.",
					"Tanggal dan jumlah tamu yang Anda pilih di panel pemesanan pada situs ini tetap berada di browser Anda. Data itu baru masuk ke pesan WhatsApp ketika Anda menekan tombolnya, dan Anda bisa memeriksa pesan tersebut sebelum mengirimnya. Kami tidak mengumpulkan data lain: tidak ada pendaftaran akun dan tidak ada formulir di situs ini.",
				],
			},
			{
				heading: "Cara kami menggunakan data",
				paragraphs: [
					"Data tersebut hanya kami pakai untuk reservasi dan operasional: mencatat pemesanan, menghubungi Anda soal ketersediaan dan kedatangan, serta memastikan kenyamanan dan keamanan menginap Anda.",
				],
			},
			{
				heading: "Yang tidak kami lakukan",
				paragraphs: [
					"Kami tidak menjual atau menyewakan data pribadi Anda kepada siapa pun. Kami tidak memasang cookie pelacakan sendiri, tidak menjalankan iklan bertarget, dan tidak membuat profil perilaku pengunjung.",
				],
			},
			{
				heading: "Analitik situs",
				paragraphs: [
					"Untuk memahami kunjungan secara umum, kami memakai dua alat analitik yang ramah privasi: Cloudflare Web Analytics dan Umami (yang kami jalankan di server sendiri). Keduanya tidak memakai cookie dan hanya menghasilkan statistik gabungan, seperti halaman yang dibuka, situs perujuk, jenis perangkat dan browser, bahasa, serta perkiraan negara.",
					"Umami tidak menyimpan alamat IP Anda dan tidak membuat profil pengunjung lintas situs. Kami tidak memakai data ini untuk mengenali Anda secara pribadi.",
				],
			},
			{
				heading: "Cookie dan penyimpanan di perangkat",
				paragraphs: [
					"Situs ini tidak memasang cookie sendiri, baik untuk pelacakan, iklan, maupun preferensi.",
					"Jika Anda memilih tema terang atau gelap secara manual, pilihan itu disimpan di penyimpanan lokal browser (localStorage) agar diingat saat Anda kembali. Isinya hanya pilihan tema, tanpa data pribadi, dan bisa Anda hapus lewat pengaturan browser.",
					"Peta Google Maps di beranda, halaman Lokasi, dan halaman Kontak dimuat hanya saat Anda menekan tombolnya atau saat bagian peta terlihat di layar. Saat dimuat, Google dapat memasang cookie atau penyimpanan serupa milik Google, yang diatur oleh kebijakan privasi Google. Situs tetap berfungsi tanpa cookie.",
				],
			},
			{
				heading: "Layanan pihak ketiga",
				paragraphs: [
					"Situs ini dimuat melalui Cloudflare (hosting, keamanan, dan Web Analytics). Percakapan WhatsApp tunduk pada kebijakan privasi WhatsApp/Meta. Tautan ke Instagram, TikTok, YouTube, dan Facebook hanyalah tautan biasa; setelah Anda membukanya, kebijakan masing-masing platform berlaku.",
				],
			},
			{
				heading: "Penyimpanan data",
				paragraphs: [
					"Riwayat percakapan reservasi kami simpan hanya selama diperlukan untuk pemesanan, pelayanan tamu, dan kewajiban pencatatan yang berlaku. Setelah tidak diperlukan, data tersebut kami hapus.",
				],
			},
			{
				heading: "Hak Anda",
				paragraphs: [
					`Anda dapat meminta salinan, koreksi, atau penghapusan data pribadi Anda kapan saja dengan menulis ke ${email}. Kami akan menindaklanjuti permintaan yang wajar tanpa biaya.`,
				],
			},
			{
				heading: "Anak-anak",
				paragraphs: [
					"Reservasi dan komunikasi ditangani oleh orang dewasa. Situs ini tidak ditujukan untuk mengumpulkan data anak secara langsung.",
				],
			},
			{
				heading: "Perubahan kebijakan",
				paragraphs: [
					"Jika kebijakan ini berubah, versi terbaru selalu tersedia di halaman ini beserta tanggal pembaruannya.",
				],
			},
		],
		questions: "Pertanyaan soal data Anda?",
	},
	en: {
		title: "Privacy Policy",
		meta: "Pondok Rasamala privacy policy: what data we receive when you book over WhatsApp, how we use it, site analytics, cookies, and your rights.",
		updatedLabel: "Last updated",
		updated: "December 5, 2026",
		intro:
			"Pondok Rasamala respects your privacy. This site is an information page: no accounts, no forms, and no first-party tracking cookies. Bookings are made directly over WhatsApp. This policy explains what data we receive, what the site measures, and how we look after it.",
		sections: [
			{
				heading: "Data we receive",
				paragraphs: [
					"When you book or ask a question over WhatsApp, phone, or email, we receive what you send us yourself: your name, phone/WhatsApp number, requested stay dates, group size, and the contents of your message.",
					"The dates and group size you choose in the booking panel on this site stay in your browser. They only go into a WhatsApp message when you tap its button, and you can review that message before sending. We collect nothing else: there is no account registration and there are no forms on this site.",
				],
			},
			{
				heading: "How we use data",
				paragraphs: [
					"We use these details only for reservations and operations: recording your booking, contacting you about availability and arrival, and keeping your stay comfortable and safe.",
				],
			},
			{
				heading: "What we do not do",
				paragraphs: [
					"We never sell or rent your personal data to anyone. We set no first-party tracking cookies, run no targeted advertising, and build no behavioural profiles of visitors.",
				],
			},
			{
				heading: "Site analytics",
				paragraphs: [
					"To understand visits in general terms, we use two privacy-friendly analytics tools: Cloudflare Web Analytics and Umami (which we run on our own server). Neither uses cookies, and both produce aggregate statistics only, such as pages viewed, referring sites, device and browser type, language, and approximate country.",
					"Umami does not store your IP address and builds no cross-site visitor profiles. We do not use this data to identify you personally.",
				],
			},
			{
				heading: "Cookies and on-device storage",
				paragraphs: [
					"This site sets no cookies of its own, whether for tracking, advertising, or preferences.",
					"If you pick a light or dark theme manually, that choice is saved in your browser's local storage (localStorage) so it is remembered when you return. It holds only the theme choice, no personal data, and you can clear it in your browser settings.",
					"The Google Map on the home, Location, and Contact pages loads only when you tap its button or when the map section scrolls into view. When it loads, Google may set its own cookies or similar storage, governed by Google's privacy policy. The site works without cookies.",
				],
			},
			{
				heading: "Third-party services",
				paragraphs: [
					"This site is served through Cloudflare (hosting, security, and Web Analytics). WhatsApp conversations are subject to the WhatsApp/Meta privacy policy. Links to Instagram, TikTok, YouTube, and Facebook are ordinary links; once you open them, each platform's own policy applies.",
				],
			},
			{
				heading: "Data retention",
				paragraphs: [
					"Booking conversation history is kept only as long as needed for reservations, guest service, and applicable record-keeping duties. Once no longer needed, it is deleted.",
				],
			},
			{
				heading: "Your rights",
				paragraphs: [
					`You may request a copy, correction, or deletion of your personal data at any time by writing to ${email}. We will follow up on reasonable requests free of charge.`,
				],
			},
			{
				heading: "Children",
				paragraphs: [
					"Bookings and communication are handled by adults. This site is not aimed at collecting data from children directly.",
				],
			},
			{
				heading: "Policy changes",
				paragraphs: [
					"If this policy changes, the latest version will always be available on this page together with its update date.",
				],
			},
		],
		questions: "Questions about your data?",
	},
};
