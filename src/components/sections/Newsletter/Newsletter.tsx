"use client";

import { AlertResponse } from "@/common/globalInterfaces";
import { RouteEnum } from "@/common/routeEnum";
import { Alert } from "@/components/atoms/Alert";
import { Button } from "@/components/atoms/Button";
import { Checkbox } from "@/components/atoms/Checkbox";
import { Doodle } from "@/components/atoms/Doodle";
import { Container } from "@/components/atoms/Grid";
import { Input } from "@/components/atoms/Input";
import { Link } from "@/i18n/routing";
import classNames from "classnames";
import { zodResolver } from "@hookform/resolvers/zod";
import { useLocale, useTranslations } from "next-intl";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { z } from "zod";
import styles from "./Newsletter.module.scss";

export const Newsletter = () => {
	const t = useTranslations("newsletter");
	const locale = useLocale();
	const [loading, setLoading] = useState(false);
	const [alert, setAlert] = useState<AlertResponse | null>(null);

	const schema = z.object({
		email: z.email(t("invalidEmail")),
		consent: z.boolean().refine(Boolean, t("consentRequired")),
	});
	type NewsletterFormData = z.infer<typeof schema>;

	const {
		register,
		control,
		handleSubmit,
		formState: { errors },
		reset,
	} = useForm<NewsletterFormData>({
		resolver: zodResolver(schema),
		defaultValues: { email: "", consent: false },
	});

	const onSubmit = async ({ email }: NewsletterFormData) => {
		try {
			setLoading(true);
			setAlert(null);

			// MailerLite sends the confirmation email: nobody is on the list until they click it.
			const { ok } = await fetch("/api/newsletter", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({ email, locale }),
			});

			if (ok) {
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
		<section id="newsletter" className={styles.newsletter}>
			<Container>
				<div className={styles.inner}>
					<Doodle name="mail" className={styles.mark} />
					<p className="text--eyebrow text--color-primary">{t("eyebrow")}</p>
					<h2>{t("title")}</h2>
					<p className={classNames(styles.description, "text--color-secondary")}>
						{t("description")}
					</p>

					<form onSubmit={handleSubmit(onSubmit)} noValidate className={styles.form}>
						<div className={styles.fields}>
							<Input
								fullWidth
								type="email"
								autoComplete="email"
								label={t("email")}
								error={errors.email?.message}
								{...register("email")}
							/>
							<Button
								type="submit"
								size="large"
								disabled={loading}
								className={styles.submit}
							>
								{loading ? t("loading") : t("submit")}
							</Button>
						</div>

						<Controller
							name="consent"
							control={control}
							render={({ field }) => (
								<Checkbox
									name={field.name}
									inputRef={field.ref}
									checked={field.value}
									onCheckedChange={field.onChange}
									required
									aria-invalid={!!errors.consent}
									aria-describedby={
										errors.consent ? "newsletter-consent-error" : undefined
									}
									className={styles.checkbox}
									label={t.rich("consentLabel", {
										// New tab, so the form keeps what the visitor typed.
										link: (chunks) => (
											<Link
												href={RouteEnum.PRIVACY}
												target="_blank"
												className={styles.privacyLink}
											>
												{chunks}
											</Link>
										),
									})}
								/>
							)}
						/>
						{errors.consent && (
							<p
								id="newsletter-consent-error"
								role="alert"
								className={classNames(styles.error, "text--p-sm")}
							>
								{errors.consent.message}
							</p>
						)}
					</form>

					<p className={classNames(styles.consent, "text--p-sm text--color-secondary")}>
						{t("unsubscribeNote")}
					</p>

					{alert && (
						<Alert
							variant="filled"
							severity={alert.severity}
							onClose={() => setAlert(null)}
							className={styles.alert}
						>
							{alert.text}
						</Alert>
					)}
				</div>
			</Container>
		</section>
	);
};
