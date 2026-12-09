import { RouteEnum } from "@/common/routeEnum";
import { Container } from "@/components/atoms/Grid";
import { Link } from "@/i18n/routing";
import classNames from "classnames";
import { useTranslations } from "next-intl";
import styles from "./Privacy.module.scss";

const SECTIONS = [
	"controller",
	"data",
	"purpose",
	"legalBasis",
	"processors",
	"retention",
	"collaborations",
	"rights",
] as const;

/** Privacy policy for the newsletter and the collaboration form, linked from both forms and the footer. */
export const Privacy = () => {
	const t = useTranslations("privacy");

	return (
		<section className={styles.privacy}>
			<Container>
				<div className={styles.inner}>
					<p className="text--eyebrow text--color-secondary">{t("eyebrow")}</p>
					<h1>{t("title")}</h1>
					<p className={classNames(styles.intro, "text--color-secondary")}>
						{t("intro")}
					</p>

					{SECTIONS.map((key) => (
						<div key={key} className={styles.block}>
							<h2 className="text--h-sm">{t(`sections.${key}.title`)}</h2>
							<p>
								{t.rich(`sections.${key}.body`, {
									email: (chunks) => (
										<a href={RouteEnum.SARAH_EMAIL} className={styles.link}>
											{chunks}
										</a>
									),
								})}
							</p>
						</div>
					))}

					<p className={classNames(styles.updated, "text--p-sm text--color-secondary")}>
						{t("updated")}
					</p>

					<Link href={RouteEnum.HOME} className={styles.back}>
						{t("backHome")}
					</Link>
				</div>
			</Container>
		</section>
	);
};
