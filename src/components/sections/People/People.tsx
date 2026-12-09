import { PEOPLE } from "@/common/people";
import { Card } from "@/components/atoms/Card";
import { Doodle } from "@/components/atoms/Doodle";
import { Container } from "@/components/atoms/Grid";
import { Swirl } from "@/components/atoms/Swirl";
import classNames from "classnames";
import { ArrowRight } from "lucide-react";
import { useTranslations } from "next-intl";
import Image from "next/image";
import styles from "./People.module.scss";

const SWIRL = "M-120 380C120 460 220 280 360 330S520 480 720 380";

/** The professionals who work at Irise, each linking to their own page. */
export const People = () => {
	const t = useTranslations("people");
	const ts = useTranslations("peopleSection");

	return (
		<section id="persone" className={styles.people} aria-labelledby="people-title">
			<Swirl d={SWIRL} className={styles.swirl} />
			<Container className={styles.inner}>
				<div className={styles.intro}>
					<Doodle name="heart" className={styles.mark} />
					<p className="text--eyebrow text--color-primary">{ts("eyebrow")}</p>
					<h2 id="people-title">{ts("title")}</h2>
					<p className={classNames(styles.body, "text--p-lg text--color-secondary")}>
						{ts("body")}
					</p>
				</div>

				<ul className={styles.grid}>
					{PEOPLE.map(({ id, name, href, photo }) => (
						<li key={id}>
							<Card
								href={href}
								className={styles.card}
								media={
									<span className={styles.frame}>
										{photo ? (
											<Image
												className={styles.image}
												src={photo}
												alt=""
												placeholder="blur"
												fill
												sizes="(min-width: 768px) 30vw, 100vw"
											/>
										) : (
											// No photo yet: the flower from the flyer stands in.
											<span className={styles.placeholder}>
												<Doodle name="flower" className={styles.flower} />
											</span>
										)}
									</span>
								}
								title={
									<span className="text--font-heading text--h-sm">{name}</span>
								}
								subtitle={<span className="text--p-md">{t(`${id}.role`)}</span>}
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
