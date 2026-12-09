"use client";

import CollaborationTemplate from "@/common/emailTemplates/CollaborationTemplate";
import { AlertResponse } from "@/common/globalInterfaces";
import { RouteEnum } from "@/common/routeEnum";
import { Alert } from "@/components/atoms/Alert";
import { Button } from "@/components/atoms/Button";
import { Card } from "@/components/atoms/Card";
import { Container } from "@/components/atoms/Grid";
import { Input } from "@/components/atoms/Input";
import { Link } from "@/i18n/routing";
import emailjs from "@emailjs/browser";
import { zodResolver } from "@hookform/resolvers/zod";
import classNames from "classnames";
import { Send } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useState } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { useForm } from "react-hook-form";
import { z } from "zod";
import styles from "./Collaborations.module.scss";

const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE as string;
const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE as string;
const publicKey = process.env.NEXT_PUBLIC_EMAILJS_KEY as string;

/**
 * Collaboration page: the copy alludes to who can collaborate (teachers, retreats, local
 * accommodation) without listing them; the full list lives in the page's SEO copy.
 * There is no general contact form on purpose: each professional runs their own classes,
 * so class questions go to them (footer contacts) and the rest to info@spazioirise.com.
 */
export const Collaborations = () => {
	const t = useTranslations("collaborations");
	const locale = useLocale();
	const [loading, setLoading] = useState(false);
	const [alert, setAlert] = useState<AlertResponse | null>(null);

	const schema = z.object({
		name: z.string().trim().min(2, t("nameRequired")),
		email: z.email(t("invalidEmail")),
		organization: z.string().trim().optional(),
		message: z.string().trim().min(10, t("messageRequired")),
	});
	type CollaborationFormData = z.infer<typeof schema>;

	const {
		register,
		handleSubmit,
		formState: { errors },
		reset,
	} = useForm<CollaborationFormData>({ resolver: zodResolver(schema) });

	const onSubmit = async (data: CollaborationFormData) => {
		try {
			setLoading(true);
			setAlert(null);

			const res = await emailjs.send(
				serviceId,
				templateId,
				{
					// Key spelled as the shared EmailJS dashboard template expects it.
					reciver_email: process.env.NEXT_PUBLIC_RECEIVER_EMAIL,
					name: data.name,
					email: data.email,
					title: `Collaborazione — ${data.name}`,
					message_html: renderToStaticMarkup(
						<CollaborationTemplate {...data} locale={locale} />
					),
				},
				publicKey
			);

			if (res.text === "OK") {
				setAlert({ severity: "success", text: t("success") });
				reset();
			} else {
				setAlert({ severity: "error", text: t("error") });
			}
		} catch {
			setAlert({ severity: "error", text: t("error") });
		} finally {
			setLoading(false);
		}
	};

	return (
		<section className={styles.collaborations}>
			<Container>
				<div className={styles.inner}>
					<div className={styles.copy}>
						<p className="text--eyebrow text--color-primary">{t("eyebrow")}</p>
						<h1>{t("title")}</h1>
						<p className={classNames(styles.lead, "text--p-lg")}>{t("lead")}</p>
						<p className={styles.body}>{t("body")}</p>

						<div className={styles.info}>
							<h2 className="text--h-xs">{t("infoTitle")}</h2>
							<p className={classNames(styles.infoBody, "text--color-secondary")}>
								{t.rich("infoBody", {
									email: (chunks) => (
										<a href={RouteEnum.IRISE_EMAIL} className={styles.link}>
											{chunks}
										</a>
									),
								})}
							</p>
						</div>
					</div>

					<Card surface="shadow" className={styles.card}>
						<form onSubmit={handleSubmit(onSubmit)} noValidate className={styles.form}>
							<Input
								fullWidth
								autoComplete="name"
								label={t("name")}
								error={errors.name?.message}
								{...register("name")}
							/>
							<Input
								fullWidth
								type="email"
								autoComplete="email"
								label={t("email")}
								error={errors.email?.message}
								{...register("email")}
							/>
							<Input
								fullWidth
								autoComplete="organization"
								label={t("organization")}
								{...register("organization")}
							/>
							<Input
								fullWidth
								multiline
								rows={6}
								label={t("message")}
								error={errors.message?.message}
								{...register("message")}
							/>

							<p className="text--p-sm text--color-secondary">
								{t.rich("privacyNote", {
									// New tab, so the form keeps what the visitor typed.
									link: (chunks) => (
										<Link
											href={RouteEnum.PRIVACY}
											target="_blank"
											className={styles.link}
										>
											{chunks}
										</Link>
									),
								})}
							</p>

							<Button
								type="submit"
								size="large"
								fullWidth
								disabled={loading}
								icon={<Send size={18} />}
							>
								{loading ? t("loading") : t("submit")}
							</Button>

							{alert && (
								<Alert
									variant="outlined"
									severity={alert.severity}
									onClose={() => setAlert(null)}
								>
									{alert.text}
								</Alert>
							)}
						</form>
					</Card>
				</div>

				<Link href={RouteEnum.HOME} className={styles.back}>
					{t("backHome")}
				</Link>
			</Container>
		</section>
	);
};
