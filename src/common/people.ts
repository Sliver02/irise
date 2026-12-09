// Professionals who work at Irise. `id` matches the teacher keys in timetable.json;
// role and bio live in the messages under `people.<id>`.
import { RouteEnum } from "@/common/routeEnum";
import sarahImage from "@public/images/sarah.jpg";
import sarah2 from "@public/images/sarah-2.jpg";
import sarah3 from "@public/images/sarah-3.jpg";
import sarah4 from "@public/images/sarah-4.jpg";
import type { StaticImageData } from "next/image";

export type PersonRoute = RouteEnum.SARAH | RouteEnum.BARBARA | RouteEnum.PAOLO;

export interface Contact {
	kind: "instagram" | "website" | "phone" | "email";
	href: RouteEnum;
	label: string;
}

export interface Person {
	id: "sarah" | "barbara" | "paolo";
	name: string;
	href: PersonRoute;
	photo?: StaticImageData;
	/** More photos for the person's page; alt texts are `people.<id>.gallery`, same order. */
	gallery?: StaticImageData[];
	/** Partita IVA, shown on the person's page. */
	vat?: string;
	contacts: Contact[];
}

export const PEOPLE: Person[] = [
	{
		id: "sarah",
		name: "Sarah Pompanin",
		href: RouteEnum.SARAH,
		photo: sarahImage,
		gallery: [sarah2, sarah3, sarah4],
		vat: "01296210253",
		contacts: [
			{ kind: "instagram", href: RouteEnum.SARAH_INSTAGRAM, label: "@smup_yoga" },
			{ kind: "website", href: RouteEnum.SARAH_SITE, label: "smupyoga.com" },
			{ kind: "phone", href: RouteEnum.SARAH_PHONE, label: "+39 366 145 0576" },
			{ kind: "email", href: RouteEnum.SARAH_EMAIL, label: "smup.yoga@gmail.com" },
		],
	},
	{
		id: "barbara",
		name: "Barbara Dall’Ò",
		href: RouteEnum.BARBARA,
		contacts: [
			{ kind: "instagram", href: RouteEnum.BARBARA_INSTAGRAM, label: "@barbaradallo" },
			{ kind: "phone", href: RouteEnum.BARBARA_PHONE, label: "+39 335 784 7337" },
		],
	},
	{
		id: "paolo",
		name: "Paolo Da Deppo",
		href: RouteEnum.PAOLO,
		contacts: [],
	},
];

/** The URL segment after /persone/. */
export const personSlug = (person: Person) => person.href.split("/").pop()!;

export const personById = (id: string) => PEOPLE.find((person) => person.id === id);
