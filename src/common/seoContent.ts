// Project-specific SEO content. The handling lives in `@/common/seo` (identical across projects).
import type { ActivityRoute } from "@/common/activities";
import { ADDRESS } from "@/common/constants";
import type { PersonRoute } from "@/common/people";
import { RouteEnum } from "@/common/routeEnum";
import type { Page } from "@/common/seo";
import type { Locale } from "@/i18n/routing";

// Production domain (no trailing slash).
export const SITE_URL = "https://spazioirise.com";
export const SITE_NAME = "Spazio Irise";

/** `og:locale` value for each supported locale. */
export const OG_LOCALE: Record<Locale, string> = { en: "en_US", it: "it_IT" };

/** Routes that are real pages (anchors, mailto:, tel: and external URLs are excluded). */
export type PageRoute =
	| RouteEnum.HOME
	| RouteEnum.PRIVACY
	| RouteEnum.COLLABORATIONS
	| ActivityRoute
	| PersonRoute;

// Every page route needs copy in every locale. TypeScript fails the build when one is missing.
// Titles ≤ ~50 chars (SITE_NAME is appended), descriptions ≤ ~160, images under 5 MB.
export const pages: Record<PageRoute, Page> = {
	[RouteEnum.HOME]: {
		image: "og.jpg",
		it: {
			title: "Spazio Irise | Yoga, pilates e meditazione",
			description:
				"Yoga, pilates, meditazione, trattamenti ayurveda e workshop a Pieve di Cadore, con Sarah Pompanin e Barbara Dall’Ò. Iscriviti alla newsletter per il calendario.",
		},
		en: {
			title: "Spazio Irise | Yoga, Pilates and meditation",
			description:
				"Yoga, Pilates, meditation, Ayurvedic treatments and workshops in Pieve di Cadore, with Sarah Pompanin and Barbara Dall’Ò. Subscribe for the activity calendar.",
		},
	},
	[RouteEnum.PRIVACY]: {
		image: "og.jpg",
		it: {
			title: "Informativa privacy",
			description: "Come Irise tratta i dati personali degli iscritti alla newsletter.",
		},
		en: {
			title: "Privacy policy",
			description: "How Irise handles the personal data of newsletter subscribers.",
		},
	},
	// The page only alludes to who can collaborate; the explicit list lives here.
	[RouteEnum.COLLABORATIONS]: {
		image: "og.jpg",
		it: {
			title: "Collaborazioni: ritiri, corsi e partner",
			description:
				"Porta il tuo corso, workshop o ritiro di yoga a Irise, sulle Dolomiti a Pieve di Cadore. Collaboriamo con insegnanti, operatori olistici e strutture ricettive.",
		},
		en: {
			title: "Collaborations: retreats, classes, partners",
			description:
				"Bring your class, workshop or yoga retreat to Irise in Pieve di Cadore, in the Dolomites. We work with teachers, holistic practitioners and local accommodation.",
		},
	},
	[RouteEnum.YOGA]: {
		image: "og.jpg",
		it: {
			title: "Yoga a Pieve di Cadore",
			description:
				"Anukalana Vinyasa, Yin, Hatha e Ashtanga a Irise, Pieve di Cadore: orari settimanali, insegnanti e contatti diretti per iscriverti.",
		},
		en: {
			title: "Yoga in Pieve di Cadore",
			description:
				"Anukalana Vinyasa, Yin, Hatha and Ashtanga yoga at Irise, Pieve di Cadore: weekly timetable, teachers and direct contacts to sign up.",
		},
	},
	[RouteEnum.PILATES]: {
		image: "og.jpg",
		it: {
			title: "Pilates a Pieve di Cadore",
			description:
				"Pilates con Sarah Pompanin a Irise, Pieve di Cadore: movimenti lenti e precisi, guidati dal respiro, per core, postura e flessibilità.",
		},
		en: {
			title: "Pilates in Pieve di Cadore",
			description:
				"Pilates with Sarah Pompanin at Irise, Pieve di Cadore: slow, precise movements led by the breath, for core, posture and flexibility.",
		},
	},
	[RouteEnum.POSTURAL]: {
		image: "og.jpg",
		it: {
			title: "Ginnastica posturale a Pieve di Cadore",
			description:
				"Ginnastica posturale con Paolo Da Deppo a Irise, Pieve di Cadore: mobilità della colonna, respiro e rinforzo profondo per muoversi meglio ogni giorno.",
		},
		en: {
			title: "Postural exercise in Pieve di Cadore",
			description:
				"Postural exercise with Paolo Da Deppo at Irise, Pieve di Cadore: spine mobility, breathing and deep strength to move better every day.",
		},
	},
	[RouteEnum.TREATMENTS]: {
		image: "og.jpg",
		it: {
			title: "Trattamenti ayurvedici e massaggi",
			description:
				"Massaggio ayurvedico e thai, rilassamento guidato e bagni di suono con Barbara Dall’Ò a Irise, Pieve di Cadore, su appuntamento.",
		},
		en: {
			title: "Ayurvedic treatments and massage",
			description:
				"Ayurvedic and Thai massage, guided relaxation and sound baths with Barbara Dall’Ò at Irise, Pieve di Cadore, by appointment.",
		},
	},
	[RouteEnum.SEASONAL]: {
		image: "og.jpg",
		it: {
			title: "Eventi stagionali: yoga all'aperto",
			description:
				"Con la bella stagione Irise porta lo yoga nei parchi e nelle piazze del Cadore. Date ed eventi con la newsletter.",
		},
		en: {
			title: "Seasonal events: outdoor yoga",
			description:
				"In the warm months Irise takes yoga to the parks and squares of Cadore. Dates and events arrive with the newsletter.",
		},
	},
	[RouteEnum.WORKSHOPS]: {
		image: "og.jpg",
		it: {
			title: "Workshop di yoga e benessere",
			description:
				"Un sabato al mese un workshop a Irise, Pieve di Cadore, per approfondire un tema o una pratica. Date e argomenti con la newsletter.",
		},
		en: {
			title: "Yoga and wellbeing workshops",
			description:
				"One Saturday a month, a workshop at Irise, Pieve di Cadore, to explore a theme or practice in depth. Dates and topics in the newsletter.",
		},
	},
	[RouteEnum.SARAH]: {
		image: "og.jpg",
		it: {
			title: "Sarah Pompanin, yoga e pilates",
			description:
				"Sarah Pompanin, fondatrice di Irise: insegnante di Anukalana Yoga, Yin Yoga, yoga per bambini e pilates. Lezioni, contatti e P. IVA.",
		},
		en: {
			title: "Sarah Pompanin, yoga and Pilates",
			description:
				"Sarah Pompanin, founder of Irise: Anukalana Yoga, Yin Yoga, kids yoga and Pilates teacher. Classes, contacts and VAT number.",
		},
	},
	[RouteEnum.BARBARA]: {
		image: "og.jpg",
		it: {
			title: "Barbara Dall’Ò, yoga e trattamenti",
			description:
				"Barbara Dall’Ò a Irise, Pieve di Cadore: yoga e trattamenti ayurvedici su appuntamento, e come contattarla.",
		},
		en: {
			title: "Barbara Dall’Ò, yoga and treatments",
			description:
				"Barbara Dall’Ò at Irise, Pieve di Cadore: yoga and Ayurvedic treatments by appointment, and how to reach her.",
		},
	},
	[RouteEnum.PAOLO]: {
		image: "og.jpg",
		it: {
			title: "Paolo Da Deppo, ginnastica posturale",
			description:
				"Le lezioni di ginnastica posturale di Paolo Da Deppo a Irise, Pieve di Cadore.",
		},
		en: {
			title: "Paolo Da Deppo, postural exercise",
			description: "Paolo Da Deppo's postural exercise classes at Irise, Pieve di Cadore.",
		},
	},
};

/** schema.org JSON-LD rendered in the root layout's <head>. Wrong data is worse than none. */
export const structuredData = (locale: string) => {
	const isItalian = locale === "it";
	const service = (it: string, en: string) => ({
		"@type": "Offer",
		itemOffered: { "@type": "Service", name: isItalian ? it : en },
	});

	// No telephone, geo, priceRange or opening hours: the studio has no central phone or
	// booking (each professional takes their own), and none of those facts is confirmed.
	return {
		"@context": "https://schema.org",
		"@type": "SportsActivityLocation",
		name: SITE_NAME,
		alternateName: "Irise",
		url: `${SITE_URL}/${locale}`,
		image: `${SITE_URL}/images/${pages[RouteEnum.HOME].image}`,
		email: "info@spazioirise.com",
		sameAs: [RouteEnum.IRISE_INSTAGRAM],
		founder: {
			"@type": "Person",
			name: "Sarah Maria Ursula Pompanin",
			sameAs: [RouteEnum.SARAH_INSTAGRAM],
		},
		address: {
			"@type": "PostalAddress",
			streetAddress: ADDRESS.street,
			postalCode: ADDRESS.postalCode,
			addressLocality: ADDRESS.city,
			addressRegion: ADDRESS.region,
			addressCountry: ADDRESS.country,
		},
		areaServed: [
			{ "@type": "City", name: "Pieve di Cadore" },
			{ "@type": "AdministrativeArea", name: "Cadore" },
		],
		hasOfferCatalog: {
			"@type": "OfferCatalog",
			name: isItalian ? "Attività" : "Activities",
			itemListElement: [
				service("Yoga", "Yoga"),
				service("Pilates", "Pilates"),
				service("Ginnastica posturale", "Postural exercise"),
				service("Meditazione", "Meditation"),
				service("Trattamenti ayurvedici", "Ayurvedic treatments"),
				service("Workshop", "Workshops"),
			],
		},
	};
};
