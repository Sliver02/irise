import classNames from "classnames";
import type { CSSProperties } from "react";
import styles from "./Doodle.module.scss";

// Hand-drawn marks under public/images/doodles. flower and sprig are traced from the
// flyer; the others come from Doodle Icons by Khushmeen Sidhu (CC0). Value: viewBox w / h.
const DOODLES = {
	flower: 966 / 1422,
	sprig: 1068 / 906,
	yoga: 145 / 163,
	pilates: 162 / 121,
	treatments: 115 / 144,
	seasonal: 145 / 134,
	workshops: 95 / 155,
	mail: 178 / 144,
	phone: 102 / 167,
	instagram: 161 / 160,
	globe: 186 / 171,
	postural: 159 / 145,
	night: 155 / 146,
	wind: 152 / 118,
	fire: 131 / 155,
	star: 146 / 148,
	heart: 143 / 131,
	music: 130 / 149,
	water: 112 / 158,
	cloud: 163 / 107,
	bulb: 116 / 160,
	calendar: 157 / 148,
	location: 102 / 162,
	sunny: 146 / 141,
} as const;

export type DoodleName = keyof typeof DOODLES;

export interface DoodleProps {
	name: DoodleName;
	/** Sets the width (the height follows the drawing); the colour is `currentColor`. */
	className?: string;
}

/** Decorative drawing, painted through a CSS mask so it takes the text colour. */
export const Doodle = ({ name, className }: DoodleProps) => (
	<span
		className={classNames(styles.doodle, className)}
		style={
			{
				"--doodle": `url(/images/doodles/${name}.svg)`,
				aspectRatio: DOODLES[name],
			} as CSSProperties
		}
		aria-hidden
	/>
);
