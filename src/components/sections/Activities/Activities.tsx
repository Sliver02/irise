import { ACTIVITIES } from "@/common/activities";
import { Card } from "@/components/atoms/Card";
import { Doodle } from "@/components/atoms/Doodle";
import { Container } from "@/components/atoms/Grid";
import { Swirl } from "@/components/atoms/Swirl";
import classNames from "classnames";
import { ArrowRight } from "lucide-react";
import { useTranslations } from "next-intl";
import Image from "next/image";
import styles from "./Activities.module.scss";

const SWIRL = "M560 -120C640 60 420 160 380 300S200 440 300 560S240 680 260 760";

/** The activity families: a photo card each, linking to the activity's page. */
export const Activities = () => {
	const t = useTranslations("activities");
	const ts = useTranslations("activitiesSection");

	return (
		<section id="attivita" className={styles.activities} aria-labelledby="activities-title">
			<Swirl d={SWIRL} className={styles.swirl} />
			<Container className={styles.inner}>
				<div className={styles.intro}>
					<Doodle name="sprig" className={styles.mark} />
					<p className="text--eyebrow text--color-primary">{ts("eyebrow")}</p>
					<h2 id="activities-title">{ts("title")}</h2>
					<p className={classNames(styles.body, "text--p-lg text--color-secondary")}>
						{ts("body")}
					</p>
				</div>

				<ul className={styles.grid}>
					{ACTIVITIES.map(({ key, href, image, doodle }) => (
						<li key={key}>
							<Card
								href={href}
								surface="shadow"
								className={styles.card}
								media={
									<span className={styles.frame}>
										<Image
											className={styles.image}
											src={image}
											alt=""
											placeholder="blur"
											fill
											sizes="(min-width: 1024px) 45vw, (min-width: 768px) 50vw, 100vw"
										/>
									</span>
								}
								icon={<Doodle name={doodle} className={styles.doodle} />}
								title={
									<span className="text--font-heading text--h-sm">
										{t(`${key}.title`)}
									</span>
								}
								subtitle={<span className="text--p-md">{t(`${key}.tagline`)}</span>}
								footer={
									<span
										className={classNames(
											styles.discover,
											"text--semibold text--color-primary"
										)}
									>
										{ts("discover")}
										<ArrowRight size={16} aria-hidden />
									</span>
								}
							/>
						</li>
					))}
				</ul>
			</Container>
		</section>
	);
};
