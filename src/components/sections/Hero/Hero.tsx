import { RouteEnum } from "@/common/routeEnum";
import { Button } from "@/components/atoms/Button";
import { Container } from "@/components/atoms/Grid";
import { Swirl } from "@/components/atoms/Swirl";
import roomImage from "@public/images/space-room.jpg";
import classNames from "classnames";
import { useTranslations } from "next-intl";
import Image from "next/image";
import styles from "./Hero.module.scss";

// Ribbon in the Swirl atom's 600×600 box.
// Runs up the left side of the copy, clear of the logo and the text.
const SWIRL = "M60 660C140 560 40 470 110 380S180 220 140 130S60 20 170 -60";

export const Hero = () => {
	const t = useTranslations("hero");

	return (
		<section className={styles.hero}>
			<div className={styles.photo}>
				<Image
					className={styles.image}
					src={roomImage}
					alt={t("imageAlt")}
					placeholder="blur"
					priority
					fill
					sizes="(min-width: 1024px) 60vw, (min-width: 768px) 50vw, 100vw"
				/>
			</div>

			<div className={styles.copy}>
				<Swirl d={SWIRL} lines={6} className={styles.swirl} />

				<Container className={styles.content}>
					<div className={styles.body}>
						{/* The logo is painted by a CSS mask; the text stays for screen readers. */}
						<h1 className={styles.logo}>Irise</h1>
						<p
							className={classNames(
								styles.eyebrow,
								"text--eyebrow text--color-secondary"
							)}
						>
							{t("eyebrow")}
						</p>
						<p className={classNames(styles.lead, "text--font-heading")}>{t("lead")}</p>
						<p className={classNames(styles.subtitle, "text--color-secondary")}>
							{t("subtitle")}
						</p>
						<Button
							size="large"
							nativeButton={false}
							render={<a href={RouteEnum.NEWSLETTER} />}
							className={styles.cta}
						>
							{t("cta")}
						</Button>
					</div>
				</Container>
			</div>
		</section>
	);
};
