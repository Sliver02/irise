"use client";

import { Checkbox as CheckboxPrimitive } from "@base-ui/react/checkbox";
import classNames from "classnames";
import { ReactNode, useId } from "react";
import styles from "./Checkbox.module.scss";

export interface CheckboxProps extends React.ComponentProps<typeof CheckboxPrimitive.Root> {
	label?: ReactNode;
	className?: string;
}

// Not a <label> wrapper: only the box toggles, so links inside the label stay plain links.
export const Checkbox = ({ label, className, ...props }: CheckboxProps) => {
	const labelId = useId();

	return (
		<div className={classNames(styles.wrapper, className)}>
			<CheckboxPrimitive.Root
				className={styles.root}
				aria-labelledby={label ? labelId : undefined}
				{...props}
			>
				<CheckboxPrimitive.Indicator className={styles.indicator}>
					<svg viewBox="0 0 16 16" fill="none" aria-hidden className={styles.checkIcon}>
						<path
							d="M3 8l4 4 6-6"
							stroke="currentColor"
							strokeWidth="2"
							strokeLinecap="round"
							strokeLinejoin="round"
						/>
					</svg>
				</CheckboxPrimitive.Indicator>
			</CheckboxPrimitive.Root>
			{label && (
				<span id={labelId} className={styles.label}>
					{label}
				</span>
			)}
		</div>
	);
};
