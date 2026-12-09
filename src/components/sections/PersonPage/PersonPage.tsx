import { activitiesOfPerson } from "@/common/activities";
import type { Person } from "@/common/people";
import { RouteEnum } from "@/common/routeEnum";
import { Doodle } from "@/components/atoms/Doodle";
import { Gallery } from "@/components/atoms/Gallery";
import { Container } from "@/components/atoms/Grid";
import { ContactList } from "@/components/molecules/ContactList";
import { Link } from "@/i18n/routing";
import classNames from "classnames";
import { ArrowLeft } from "lucide-react";
import { useTranslations } from "next-intl";
import Image from "next/image";
import styles from "./PersonPage.module.scss";

/** One professional: who they are, their own contacts, P.IVA and weekly classes. */
export const PersonPage = ({ person }: { person: Person }) => {
	const t = useTranslations("people");
	const ta = useTranslations("activities");
	const tp = useTranslations("personPage");
	const { id, name, photo, gallery, vat, contacts } = person;

	const activities = activitiesOfPerson(id);
	const bio = t.has(`${id}.bio`) ? (t.raw(`${id}.bio`) as string[]) : [];
	const alts = t.has(`${id}.gallery`) ? (t.raw(`${id}.gallery`) as string[]) : [];

	return (
		<article className={styles.page}>
			<header className={styles.top}>
				<div className={styles.photo}>
					{photo ? (
						<Image
							className={styles.image}
							src={photo}
							alt={t(`${id}.photoAlt`)}
							placeholder="blur"
							priority
							fill
							sizes="(min-width: 768px) 50vw, 100vw"
						/>
					) : (
						// No photo yet: the flower from the flyer stands in.
						<span className={styles.placeholder}>
							<Doodle name="flower" className={styles.flower} />
						</span>
					)}
				</div>

				<div className={styles.copy}>
					<p className="text--eyebrow text--color-primary">{tp("eyebrow")}</p>
					<h1>{name}</h1>
					<p className="text--p-lg text--color-secondary">{t(`${id}.role`)}</p>

					{bio.length > 0 && (
						<div className={styles.bio}>
							{bio.map((paragraph) => (
								<p key={paragraph}>{paragraph}</p>
							))}
						</div>
					)}

					<h2
						className={classNames(
							styles.label,
							"text--p-sm text--uppercase text--semibold"
						)}
					>
						{tp("contacts")}
					</h2>
					{contacts.length > 0 ? (
						<ContactList contacts={contacts} className={styles.contacts} />
					) : (
						<p className={classNames(styles.contacts, "text--color-secondary")}>
							{tp.rich("noContacts", {
								name,
								email: (chunks) => (
									<a href={RouteEnum.IRISE_EMAIL} className={styles.link}>
										{chunks}
									</a>
								),
							})}
						</p>
					)}

					{vat && (
						<p className={classNames(styles.vat, "text--p-sm text--color-secondary")}>
							{tp("vat")} {vat}
						</p>
					)}
				</div>
			</header>

			<Container className={styles.details}>
				{activities.length > 0 && (
					<nav aria-labelledby="activities-title">
						<h2 id="activities-title" className="text--h-sm">
							{tp("activities")}
						</h2>
						<ul className={styles.activities}>
							{activities.map((a) => (
								<li key={a.key}>
									<Link href={a.href} className={styles.activity}>
										<Doodle name={a.doodle} className={styles.activityDoodle} />
										<span className={styles.activityText}>
											<span className="text--font-heading text--h-xs">
												{ta(`${a.key}.title`)}
											</span>
											<span className="text--p-sm text--color-secondary">
												{ta(`${a.key}.tagline`)}
											</span>
										</span>
									</Link>
								</li>
							))}
						</ul>
					</nav>
				)}

				{gallery && (
					<Gallery
						className={styles.gallery}
						photos={gallery.map((src, i) => ({ src, alt: alts[i] }))}
					/>
				)}

				<Link href={RouteEnum.HOME + RouteEnum.PEOPLE} className={styles.back}>
					<ArrowLeft size={16} aria-hidden />
					{tp("backHome")}
				</Link>
			</Container>
		</article>
	);
};
