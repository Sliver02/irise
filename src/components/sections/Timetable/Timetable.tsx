"use client";

import timetable from "@/common/timetable.json";
import { Card } from "@/components/atoms/Card";
import { FadeIn } from "@/components/atoms/FadeIn";
import { Container } from "@/components/atoms/Grid";
import { Link } from "@/i18n/routing";
import classNames from "classnames";
import { CalendarDays, type LucideIcon, Star, Sun } from "lucide-react";
import { useFormatter, useTranslations } from "next-intl";
import { type CSSProperties, useState } from "react";
import styles from "./Timetable.module.scss";

const DAYS = ["mon", "tue", "wed", "thu", "fri", "sat", "sun"] as const;
type Day = (typeof DAYS)[number];

/** Footnotes, in the order they are listed under the table. */
const NOTES = { limited: Star, monthly: CalendarDays, seasonal: Sun } satisfies Record<
	string,
	LucideIcon
>;
type Note = keyof typeof NOTES;

interface Teacher {
	/** People have a name; "events" takes its label from the messages. */
	name?: string;
	color: "blu" | "salvia" | "pesca" | "glicine";
}

interface Class {
	day: Day;
	/** Start time, "HH:MM". Each distinct time is one row. */
	time: string;
	/** Key into `timetable.activities` in the messages. */
	activity: string;
	teacher: string;
	note?: Note;
	/** Occasional: shown greyed out. */
	muted?: boolean;
	/** Dedicated page, once it exists. */
	href?: string;
}

const data = timetable as {
	days: Day[];
	teachers: Record<string, Teacher>;
	classes: Class[];
};

const times = [...new Set(data.classes.map((c) => c.time))].sort();
const notesUsed = (Object.keys(NOTES) as Note[]).filter((note) =>
	data.classes.some((c) => c.note === note)
);

const NoteIcon = ({ note }: { note: Note }) => {
	const Icon = NOTES[note];
	// The star is filled, as on the flyer; the others are outlines.
	return (
		<Icon size="1em" strokeWidth={2.25} fill={note === "limited" ? "currentColor" : "none"} />
	);
};

/** 1 January 2024 was a Monday: offset from it to get a weekday's name in any locale. */
const weekday = (day: Day) => new Date(Date.UTC(2024, 0, 1 + DAYS.indexOf(day)));

export const Timetable = () => {
	const t = useTranslations("timetable");
	const format = useFormatter();
	/** Teacher picked in the legend: everyone else's classes fade. */
	const [focus, setFocus] = useState<string | null>(null);

	const teacherLabel = (id: string) => data.teachers[id].name ?? t(`teachers.${id}`);

	const renderClass = (c: Class) => {
		const { color } = data.teachers[c.teacher];
		const tagline = `activities.${c.activity}.tagline`;

		const content = (
			<>
				<span className="text--p-sm text--uppercase">
					{t(`activities.${c.activity}.title`)}
				</span>
				{t.has(tagline) && <span className="text--p-sm">{t(tagline)}</span>}
				<span className="srOnly">
					, {teacherLabel(c.teacher)}
					{c.note && ` (${t(`notes.${c.note}`)})`}
				</span>
				{c.note && (
					<span
						className={classNames(styles.mark, "text--p-lg text--color-primary")}
						aria-hidden
					>
						<NoteIcon note={c.note} />
					</span>
				)}
			</>
		);

		const className = classNames(styles.class, styles[color], {
			[styles.muted]: c.muted,
			[styles.dimmed]: focus !== null && focus !== c.teacher,
		});

		return c.href ? (
			<Link
				key={`${c.activity}-${c.teacher}`}
				href={c.href}
				className={classNames(className, styles.linked)}
			>
				{content}
			</Link>
		) : (
			<div key={`${c.activity}-${c.teacher}`} className={className}>
				{content}
			</div>
		);
	};

	return (
		<section id="timetable" className={styles.timetable}>
			<Container>
				<div
					className={styles.inner}
					style={{ "--rows": times.length } as CSSProperties}
				>
					<p className="text--eyebrow text--color-primary">{t("eyebrow")}</p>
					<h2 id="timetable-title">{t("title")}</h2>
					<p className={classNames(styles.body, "text--p-lg text--color-secondary")}>
						{t("body")}
					</p>

					<FadeIn className={styles.reveal}>
						<Card surface="flat" className={styles.card}>
							{/* Scrolls sideways on phones; the hour column stays pinned. */}
							<div className={styles.scroller}>
								<table
									className={styles.table}
									aria-labelledby="timetable-title"
									style={
										{
											"--share": `${100 / data.days.length}%`,
										} as CSSProperties
									}
								>
									<colgroup>
										<col className={styles.timeCol} />
										{data.days.map((day) => (
											<col key={day} className={styles.dayCol} />
										))}
									</colgroup>
									<thead>
										<tr>
											<td className={styles.corner} />
											{data.days.map((day, i) => (
												<th
													key={day}
													scope="col"
													className={classNames(
														styles.day,
														"text--strong text--uppercase text--color-brand",
														{
															[styles.shaded]: i % 2 === 0,
														}
													)}
												>
													<abbr
														className={styles.abbr}
														title={format.dateTime(weekday(day), {
															weekday: "long",
															timeZone: "UTC",
														})}
													>
														{format.dateTime(weekday(day), {
															weekday: "short",
															timeZone: "UTC",
														})}
													</abbr>
												</th>
											))}
										</tr>
									</thead>
									<tbody>
										{times.map((time) => (
											<tr key={time} className={styles.row}>
												<th
													scope="row"
													className={classNames(
														styles.time,
														"text--p-sm text--strong text--color-brand"
													)}
												>
													{time.replace(/^0/, "")}
												</th>
												{data.days.map((day, i) => (
													<td
														key={day}
														className={classNames(styles.cell, {
															[styles.shaded]: i % 2 === 0,
														})}
													>
														{data.classes
															.filter(
																(c) =>
																	c.day === day && c.time === time
															)
															.map(renderClass)}
													</td>
												))}
											</tr>
										))}
									</tbody>
								</table>
							</div>
						</Card>
					</FadeIn>

					<div role="group" aria-label={t("legendLabel")} className={styles.legend}>
						{Object.entries(data.teachers).map(([id, { color }]) => (
							<button
								key={id}
								type="button"
								aria-pressed={focus === id}
								className={classNames(styles.legendItem, "text--semibold")}
								onClick={() => setFocus(focus === id ? null : id)}
							>
								<span
									className={classNames(styles.swatch, styles[color])}
									aria-hidden
								/>
								{teacherLabel(id)}
							</button>
						))}
					</div>

					{notesUsed.length > 0 && (
						<ul
							className={classNames(styles.notes, "text--p-sm text--color-secondary")}
						>
							{notesUsed.map((note) => (
								<li key={note} className={styles.note}>
									<span className="text--color-primary" aria-hidden>
										<NoteIcon note={note} />
									</span>
									{t(`notes.${note}`)}
								</li>
							))}
						</ul>
					)}
				</div>
			</Container>
		</section>
	);
};
