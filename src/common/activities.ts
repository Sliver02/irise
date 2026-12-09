// The activity families from the flyer, plus postural exercise. Copy lives in the messages
// under `activities.<key>`; variations under `activities.<key>.variations.<variation key>`.
import type { Person } from "@/common/people";
import { RouteEnum } from "@/common/routeEnum";
import type { Class } from "@/common/timetable";
import type { DoodleName } from "@/components/atoms/Doodle";
import pilatesImage from "@public/images/activity-pilates.jpg";
import posturalImage from "@public/images/activity-postural.jpg";
import seasonalImage from "@public/images/activity-seasonal.jpg";
import treatmentsImage from "@public/images/activity-treatments.jpg";
import workshopsImage from "@public/images/activity-workshops.jpg";
import yogaImage from "@public/images/activity-yoga.jpg";
import heartImage from "@public/images/hero.jpg";
import pilates2 from "@public/images/pilates-2.jpg";
import pilates3 from "@public/images/pilates-3.jpg";
import postural2 from "@public/images/postural-2.jpg";
import postural3 from "@public/images/postural-3.jpg";
import seasonal2 from "@public/images/seasonal-2.jpg";
import treatments2 from "@public/images/treatments-2.jpg";
import treatments3 from "@public/images/treatments-3.jpg";
import treatments4 from "@public/images/treatments-4.jpg";
import workshops2 from "@public/images/workshops-2.jpg";
import workshops3 from "@public/images/workshops-3.jpg";
import yoga2 from "@public/images/yoga-2.jpg";
import yoga3 from "@public/images/yoga-3.jpg";
import yoga4 from "@public/images/yoga-4.jpg";
import type { StaticImageData } from "next/image";

export type ActivityRoute =
	| RouteEnum.YOGA
	| RouteEnum.PILATES
	| RouteEnum.POSTURAL
	| RouteEnum.TREATMENTS
	| RouteEnum.SEASONAL
	| RouteEnum.WORKSHOPS;

export interface Variation {
	key: string;
	doodle: DoodleName;
}

export interface Activity {
	key: "yoga" | "pilates" | "postural" | "treatments" | "seasonal" | "workshops";
	href: ActivityRoute;
	image: StaticImageData;
	/** More photos for the activity page; alt texts are `activities.<key>.gallery`, same order. */
	gallery: StaticImageData[];
	doodle: DoodleName;
	variations: Variation[];
	/** Who leads it, in display order. Empty: the page points to info@. */
	people: Person["id"][];
	/** `timetable.json` activity keys that belong to this family (links in the weekly grid). */
	classes: string[];
}

export const ACTIVITIES: Activity[] = [
	{
		key: "yoga",
		href: RouteEnum.YOGA,
		image: yogaImage,
		gallery: [yoga2, yoga3, yoga4],
		doodle: "yoga",
		variations: [
			{ key: "anukalana", doodle: "wind" },
			{ key: "yin", doodle: "night" },
			{ key: "hatha", doodle: "sunny" },
			{ key: "ashtanga", doodle: "fire" },
			{ key: "nidra", doodle: "cloud" },
			{ key: "meditation", doodle: "yoga" },
			{ key: "kids", doodle: "star" },
			{ key: "beginners", doodle: "heart" },
		],
		people: ["sarah", "barbara"],
		classes: [
			"ashtanga",
			"slowFlow",
			"vinyasa",
			"funzionale",
			"flow",
			"balance",
			"nidra",
			"yinYoga",
			"bimbi",
			"daZero",
			"meditazione",
		],
	},
	{
		key: "pilates",
		href: RouteEnum.PILATES,
		image: pilatesImage,
		gallery: [pilates3, pilates2],
		doodle: "pilates",
		variations: [
			{ key: "mat", doodle: "pilates" },
			{ key: "props", doodle: "star" },
		],
		people: ["sarah"],
		classes: ["pilates"],
	},
	{
		key: "postural",
		href: RouteEnum.POSTURAL,
		image: posturalImage,
		gallery: [postural2, postural3],
		doodle: "postural",
		variations: [
			{ key: "spine", doodle: "wind" },
			{ key: "breath", doodle: "cloud" },
			{ key: "core", doodle: "fire" },
		],
		people: ["paolo"],
		classes: ["posturale"],
	},
	{
		key: "treatments",
		href: RouteEnum.TREATMENTS,
		image: treatmentsImage,
		gallery: [treatments2, treatments3, treatments4],
		doodle: "treatments",
		variations: [
			{ key: "ayurvedic", doodle: "water" },
			{ key: "thai", doodle: "treatments" },
			{ key: "relaxation", doodle: "cloud" },
			{ key: "sound", doodle: "music" },
		],
		people: ["barbara"],
		classes: [],
	},
	{
		key: "seasonal",
		href: RouteEnum.SEASONAL,
		image: seasonalImage,
		gallery: [seasonal2, heartImage],
		doodle: "seasonal",
		variations: [
			{ key: "square", doodle: "seasonal" },
			{ key: "parks", doodle: "location" },
		],
		people: [],
		classes: ["yogaInPiazza"],
	},
	{
		key: "workshops",
		href: RouteEnum.WORKSHOPS,
		image: workshopsImage,
		gallery: [workshops2, workshops3],
		doodle: "workshops",
		variations: [
			{ key: "monthly", doodle: "calendar" },
			{ key: "deep", doodle: "bulb" },
		],
		people: [],
		classes: ["workshop"],
	},
];

/** The URL segment after /attivita/. */
export const activitySlug = (activity: Activity) => activity.href.split("/").pop()!;

export const activityOfClass = (cls: Class) =>
	ACTIVITIES.find((activity) => activity.classes.includes(cls.activity));

/** The activities a person leads, in ACTIVITIES order. */
export const activitiesOfPerson = (id: Person["id"]) =>
	ACTIVITIES.filter((activity) => activity.people.includes(id));
