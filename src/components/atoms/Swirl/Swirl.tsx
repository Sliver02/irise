import classNames from "classnames";
import styles from "./Swirl.module.scss";

export interface SwirlProps {
	/** SVG path in the 0 0 600 600 box (the box is cropped to fill, not stretched). */
	d: string;
	/** Number of parallel hairlines. */
	lines?: number;
	/** Distance between two hairlines, in viewBox units. */
	gap?: number;
	/** Position and size it; colours come from --swirl-ink and --swirl-paper. */
	className?: string;
}

const INK = 1.2;

/**
 * Hand-drawn ribbon of parallel hairlines. The same path is stroked `lines` times from wide
 * to narrow; each ink stroke is covered by a paper stroke 2·INK narrower, so only the edges
 * remain. Paper must match the background it sits on (--swirl-paper).
 */
export const Swirl = ({ d, lines = 6, gap = 9, className }: SwirlProps) => (
	<svg
		className={classNames(styles.swirl, className)}
		viewBox="0 0 600 600"
		preserveAspectRatio="xMinYMid slice"
		aria-hidden
	>
		{Array.from({ length: lines }, (_, i) => {
			const width = (lines - i) * gap;
			return (
				<g key={width}>
					<path className={styles.ink} d={d} pathLength={1} strokeWidth={width} />
					<path
						className={styles.paper}
						d={d}
						pathLength={1}
						strokeWidth={width - 2 * INK}
					/>
				</g>
			);
		})}
	</svg>
);
