import { ADDRESS } from "@/common/constants";
import { RouteEnum } from "@/common/routeEnum";
import { Container } from "@/components/atoms/Grid";
import { Instagram } from "@/components/atoms/SocialIcons";
import { Link } from "@/i18n/routing";
import classNames from "classnames";
import { Handshake, Mail, MapPin, Phone } from "lucide-react";
import { useTranslations } from "next-intl";
import { ReactNode } from "react";
import styles from "./Footer.module.scss";

interface Contact {
	name: string;
	links: { href: RouteEnum; label: string; icon: ReactNode }[];
}

const CONTACTS: Contact[] = [
	{
		name: "Sarah Maria Ursula Pompanin",
		links: [
			{ href: RouteEnum.SARAH_EMAIL, label: "smup.yoga@gmail.com", icon: <Mail size={16} /> },
			{ href: RouteEnum.SARAH_PHONE, label: "+39 366 145 0576", icon: <Phone size={16} /> },
			{ href: RouteEnum.SARAH_INSTAGRAM, label: "@smup_yoga", icon: <Instagram size={16} /> },
		],
	},
	{
		name: "Barbara Dall’Ò",
		links: [
			{ href: RouteEnum.BARBARA_PHONE, label: "+39 335 784 7337", icon: <Phone size={16} /> },
			{
				href: RouteEnum.BARBARA_INSTAGRAM,
				label: "@barbaradallo",
				icon: <Instagram size={16} />,
			},
		],
	},
];

export const Footer = () => {
	const t = useTranslations("footer");

	return (
		<footer className={styles.footer}>
			<Container>
				<div className={styles.top}>
					<div>
						<p className="text--font-heading text--h-sm text--uppercase">Irise</p>
						<p className={styles.tagline}>{t("tagline")}</p>
						<ul className={styles.list}>
							<li>
								<a
									href={RouteEnum.MAP}
									className={styles.link}
									target="_blank"
									rel="noopener noreferrer"
								>
									<span className={styles.icon} aria-hidden>
										<MapPin size={16} />
									</span>
									{ADDRESS.street}, {ADDRESS.city}
								</a>
							</li>
							<li>
								<a href={RouteEnum.IRISE_EMAIL} className={styles.link}>
									<span className={styles.icon} aria-hidden>
										<Mail size={16} />
									</span>
									info@spazioirise.com
								</a>
							</li>
							<li>
								<a
									href={RouteEnum.IRISE_INSTAGRAM}
									className={styles.link}
									target="_blank"
									rel="noopener noreferrer"
								>
									<span className={styles.icon} aria-hidden>
										<Instagram size={16} />
									</span>
									@spazio_irise
								</a>
							</li>
							<li>
								<Link href={RouteEnum.COLLABORATIONS} className={styles.link}>
									<span className={styles.icon} aria-hidden>
										<Handshake size={16} />
									</span>
									{t("collaborations")}
								</Link>
							</li>
						</ul>
					</div>

					<div>
						<h2 className={classNames(styles.heading, "text--eyebrow")}>
							{t("contacts")}
						</h2>
						<div className={styles.people}>
							{CONTACTS.map(({ name, links }) => (
								<address key={name} className={styles.person}>
									<p className="text--font-heading text--p-xl">{name}</p>
									<ul className={styles.list}>
										{links.map(({ href, label, icon }) => {
											const external = href.startsWith("http");
											return (
												<li key={href}>
													<a
														href={href}
														className={styles.link}
														target={external ? "_blank" : undefined}
														rel={
															external
																? "noopener noreferrer"
																: undefined
														}
													>
														<span className={styles.icon} aria-hidden>
															{icon}
														</span>
														{label}
													</a>
												</li>
											);
										})}
									</ul>
								</address>
							))}
						</div>
					</div>
				</div>

				<p className={classNames(styles.bottom, "text--p-sm")}>
					<span>
						© {new Date().getFullYear()} Irise — {t("copyright")} — P.IVA 01296210253
					</span>
					<Link href={RouteEnum.PRIVACY} className={styles.link}>
						{t("privacy")}
					</Link>
					<span>
						{t("credits")}{" "}
						<a
							href="https://www.jacopopanzera.com/"
							target="_blank"
							rel="noopener noreferrer"
							className={styles.link}
						>
							Jacopo Panzera
						</a>
					</span>
				</p>
			</Container>
		</footer>
	);
};
