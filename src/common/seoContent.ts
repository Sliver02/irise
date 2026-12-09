// Project-specific SEO content. The handling lives in `@/common/seo` (identical across projects).
import { ADDRESS } from "@/common/constants";
import { RouteEnum } from "@/common/routeEnum";
import type { Page } from "@/common/seo";
import type { Locale } from "@/i18n/routing";

// Production domain (no trailing slash).
export const SITE_URL = "https://spazioirise.com";
export const SITE_NAME = "Spazio Irise";

/** `og:locale` value for each supported locale. */
export const OG_LOCALE: Record<Locale, string> = { en: "en_US", it: "it_IT" };

/** Routes that are real pages (anchors, mailto:, tel: and external URLs are excluded). */
export type PageRoute = RouteEnum.HOME | RouteEnum.PRIVACY | RouteEnum.COLLABORATIONS;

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
				service("Meditazione", "Meditation"),
				service("Trattamenti ayurvedici", "Ayurvedic treatments"),
				service("Workshop", "Workshops"),
			],
		},
	};
};
