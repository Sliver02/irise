import { ACTIVITIES, type Activity } from "@/common/activities";
import { personById } from "@/common/people";
import { RouteEnum } from "@/common/routeEnum";
import { Card } from "@/components/atoms/Card";
import { Doodle } from "@/components/atoms/Doodle";
import { Gallery } from "@/components/atoms/Gallery";
import { Container } from "@/components/atoms/Grid";
import { ContactList } from "@/components/molecules/ContactList";
import { Link } from "@/i18n/routing";
import classNames from "classnames";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useTranslations } from "next-intl";
import Image from "next/image";
import styles from "./ActivityPage.module.scss";

/** One activity: what the practice is, its variations, and who leads it (with their contacts). */
export const ActivityPage = ({ activity }: { activity: Activity }) => {
	const t = useTranslations("activities");
	const tp = useTranslations("activityPage");
	const tr = useTranslations("people");
	const { key, image, gallery, doodle, variations } = activity;

	const people = activity.people.map((id) => personById(id)!);
	const about = t.raw(`${key}.about`) as string[];
	const alts = t.raw(`${key}.gallery`) as string[];

	return (
		<article className={styles.page}>
			<header className={styles.top}>
				<div className={styles.photo}>
					<Image
						className={styles.image}
						src={image}
						alt={t(`${key}.imageAlt`)}
						placeholder="blur"
						priority
						fill
						sizes="(min-width: 768px) 50vw, 100vw"
					/>
				</div>

				<div className={styles.copy}>
					<Doodle name={doodle} className={styles.doodle} />
					<p className="text--eyebrow text--color-primary">{tp("eyebrow")}</p>
					<h1>{t(`${key}.title`)}</h1>
					<p className={classNames(styles.intro, "text--p-lg")}>{t(`${key}.intro`)}</p>
				</div>
			</header>

			<Container className={styles.details}>
				<section className={styles.about} aria-labelledby="about-title">
					<h2 id="about-title">{tp("about")}</h2>
					<div className={styles.aboutText}>
						{about.map((paragraph) => (
							<p key={paragraph} className="text--p-lg">
								{paragraph}
							</p>
						))}
					</div>
				</section>

				<Gallery
					className={styles.gallery}
					photos={gallery.map((src, i) => ({ src, alt: alts[i] }))}
				/>

				<section className={styles.section} aria-labelledby="variations-title">
					<h2 id="variations-title">{tp("variations")}</h2>
					<ul className={styles.variations}>
						{variations.map((variation) => (
							<li key={variation.key}>
								<Card
									className={styles.variation}
									icon={
										<Doodle name={variation.doodle} className={styles.icon} />
									}
									title={
										<span className="text--font-heading text--h-xs">
											{t(`${key}.variations.${variation.key}.name`)}
										</span>
									}
								>
									{t(`${key}.variations.${variation.key}.text`)}
								</Card>
							</li>
						))}
					</ul>
				</section>

				<section className={styles.section} aria-labelledby="people-title">
					<h2 id="people-title">{tp("people")}</h2>
					{people.length > 0 ? (
						<ul className={styles.people}>
							{people.map((person) => (
								<li key={person.id}>
									<Card
										surface="shadow"
										className={styles.person}
										media={
											<span className={styles.portrait}>
												{person.photo ? (
													<Image
														className={styles.image}
														src={person.photo}
														alt=""
														placeholder="blur"
														fill
														sizes="12rem"
													/>
												) : (
													<Doodle
														name="flower"
														className={styles.flower}
													/>
												)}
											</span>
										}
										title={
											<span className="text--font-heading text--h-sm">
												{person.name}
											</span>
										}
										subtitle={
											<span className="text--p-md">
												{tr(`${person.id}.role`)}
											</span>
										}
										footer={
											<Link
												href={person.href}
												className={classNames(
													styles.profile,
													"text--semibold"
												)}
											>
												{tp("profile")}
												<ArrowRight size={16} aria-hidden />
											</Link>
										}
									>
										<ContactList contacts={person.contacts} />
									</Card>
								</li>
							))}
						</ul>
					) : (
						<p className={classNames(styles.empty, "text--p-lg text--color-secondary")}>
							{tp.rich("peopleEmpty", {
								email: (chunks) => (
									<a href={RouteEnum.IRISE_EMAIL} className={styles.link}>
										{chunks}
									</a>
								),
							})}
						</p>
					)}
				</section>

				<nav className={styles.other} aria-labelledby="other-title">
					<h2 id="other-title" className="text--h-sm">
						{tp("other")}
					</h2>
					<ul className={styles.otherList}>
						{ACTIVITIES.filter((a) => a.key !== key).map((a) => (
							<li key={a.key}>
								<Link href={a.href} className={styles.otherLink}>
									<Doodle name={a.doodle} className={styles.otherDoodle} />
									<span className="text--font-heading text--h-xs">
										{t(`${a.key}.title`)}
									</span>
								</Link>
							</li>
						))}
					</ul>
				</nav>

				<Link href={RouteEnum.HOME + RouteEnum.ACTIVITIES} className={styles.back}>
					<ArrowLeft size={16} aria-hidden />
					{tp("backHome")}
				</Link>
			</Container>
		</article>
	);
};
