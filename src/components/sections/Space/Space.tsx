import { RouteEnum } from "@/common/routeEnum";
import { Button } from "@/components/atoms/Button";
import { Gallery } from "@/components/atoms/Gallery";
import { Doodle } from "@/components/atoms/Doodle";
import { Container } from "@/components/atoms/Grid";
import { Swirl } from "@/components/atoms/Swirl";
import viewImage from "@public/images/hero.jpg";
import floorImage from "@public/images/space-floor.jpg";
import juteImage from "@public/images/space-jute.jpg";
import plantImage from "@public/images/space-plant.jpg";
import windowImage from "@public/images/space-window.jpg";
import { useTranslations } from "next-intl";
import styles from "./Space.module.scss";

// Alt texts are `space.gallery`, in this order.
const PHOTOS = [floorImage, windowImage, plantImage, viewImage, juteImage];

const SWIRL = "M-120 300C100 200 220 420 340 340S520 160 720 260";

/** The room itself: photos of the space, then what it feels like to be there. */
export const Space = () => {
	const t = useTranslations("space");
	const alts = t.raw("gallery") as string[];

	return (
		<section className={styles.space} aria-labelledby="space-title">
			<Container className={styles.inner}>
				<div className={styles.head}>
					<Doodle name="flower" className={styles.mark} />
					<div>
						<p className="text--eyebrow text--color-primary">{t("eyebrow")}</p>
						<h2 id="space-title">{t("title")}</h2>
					</div>
				</div>

				<Gallery
					className={styles.gallery}
					photos={PHOTOS.map((src, i) => ({ src, alt: alts[i] }))}
				/>

				<div className={styles.foot}>
					<p className="text--p-lg">{t("body")}</p>
					<Button
						variant="outlined"
						nativeButton={false}
						render={<a href={RouteEnum.TIMETABLE} />}
					>
						{t("cta")}
					</Button>
				</div>
			</Container>
			<Swirl d={SWIRL} className={styles.swirl} />
		</section>
	);
};
