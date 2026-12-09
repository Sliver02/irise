import "@/designSystem/globals.scss";
import "lenis/dist/lenis.css";
import { rootMeta } from "@/common/seo";
import { RouteEnum } from "@/common/routeEnum";
import { structuredData } from "@/common/seoContent";
import { SmoothScroll } from "@/components/atoms/SmoothScroll";
import { Footer } from "@/components/organisms/Footer";
import { Header } from "@/components/organisms/Header";
import { locales } from "@/i18n/routing";
import classNames from "classnames";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations } from "next-intl/server";
import { Nunito } from "next/font/google";
import localFont from "next/font/local";

// Amatic SC has capitals only: keep it to short titles.
const amatic = localFont({
	src: "../../fonts/AmaticSC-Bold.ttf",
	weight: "700",
	variable: "--font-amatic",
});

// Variable font: every weight from one file, self-hosted by next/font at build time.
const nunito = Nunito({ subsets: ["latin"], variable: "--font-nunito" });

export const generateMetadata = rootMeta;

export function generateStaticParams() {
	return locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
	children,
	params,
}: {
	children: React.ReactNode;
	params: Promise<{ locale: string }>;
}) {
	const { locale } = await params;
	const messages = await getMessages();
	const t = await getTranslations("nav");

	// Home sections are prefixed with HOME so the links also work from the inner pages.
	const navItems = [
		{ href: RouteEnum.HOME + RouteEnum.ACTIVITIES, label: t("activities") },
		{ href: RouteEnum.HOME + RouteEnum.PEOPLE, label: t("people") },
		{ href: RouteEnum.HOME + RouteEnum.TIMETABLE, label: t("timetable") },
		{ href: RouteEnum.COLLABORATIONS, label: t("collaborations") },
	];

	return (
		<html
			lang={locale}
			data-theme="light"
			className={classNames(nunito.variable, amatic.variable)}
		>
			<head>
				<script
					type="application/ld+json"
					dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData(locale)) }}
				/>
			</head>
			<body>
				<NextIntlClientProvider messages={messages}>
					{/* anchors: in-page links (#newsletter, #timetable) glide via Lenis. */}
					<SmoothScroll options={{ anchors: true }}>
						<Header
							logo={
								<span className="text--font-heading text--h-sm text--uppercase">
									Irise
								</span>
							}
							navItems={navItems}
						/>
						<main>{children}</main>
						<Footer />
					</SmoothScroll>
				</NextIntlClientProvider>
			</body>
		</html>
	);
}
