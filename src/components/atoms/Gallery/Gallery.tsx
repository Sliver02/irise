import classNames from "classnames";
import Image, { type StaticImageData } from "next/image";
import type { CSSProperties } from "react";
import styles from "./Gallery.module.scss";

export interface GalleryPhoto {
	src: StaticImageData;
	alt: string;
}

export interface GalleryProps {
	photos: GalleryPhoto[];
	className?: string;
}

/** Justified rows: every photo keeps its aspect ratio and the row shares one height. */
export const Gallery = ({ photos, className }: GalleryProps) => (
	<ul className={classNames(styles.gallery, className)}>
		{photos.map(({ src, alt }) => (
			<li
				key={src.src}
				className={styles.item}
				style={{ "--ratio": src.width / src.height } as CSSProperties}
			>
				<Image
					className={styles.image}
					src={src}
					alt={alt}
					placeholder="blur"
					fill
					sizes="(min-width: 768px) 45vw, 100vw"
				/>
			</li>
		))}
	</ul>
);
