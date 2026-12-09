// Typed access to timetable.json, shared by the weekly grid and the activity / person pages.
import data from "@/common/timetable.json";

export const DAYS = ["mon", "tue", "wed", "thu", "fri", "sat", "sun"] as const;
export type Day = (typeof DAYS)[number];

export type Note = "limited" | "monthly" | "seasonal";

export interface Teacher {
	/** People have a name; "events" takes its label from the messages. */
	name?: string;
	color: "blu" | "salvia" | "pesca" | "glicine";
}

export interface Class {
	day: Day;
	/** Start time, "HH:MM". Each distinct time is one row. */
	time: string;
	/** Key into `timetable.activities` in the messages. */
	activity: string;
	teacher: string;
	note?: Note;
	/** Occasional: shown greyed out. */
	muted?: boolean;
}

export const timetable = data as {
	days: Day[];
	teachers: Record<string, Teacher>;
	classes: Class[];
};

/** 1 January 2024 was a Monday: offset from it to get a weekday's name in any locale. */
export const weekday = (day: Day) => new Date(Date.UTC(2024, 0, 1 + DAYS.indexOf(day)));
