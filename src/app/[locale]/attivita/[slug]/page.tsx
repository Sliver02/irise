import { ACTIVITIES, activitySlug } from "@/common/activities";
import { pageMetadata } from "@/common/seo";
import { ActivityPage } from "@/components/sections/ActivityPage";
import { notFound } from "next/navigation";

type Params = Promise<{ locale: string; slug: string }>;

const findActivity = (slug: string) => ACTIVITIES.find((a) => activitySlug(a) === slug);

export const dynamicParams = false;

export const generateStaticParams = () => ACTIVITIES.map((a) => ({ slug: activitySlug(a) }));

export const generateMetadata = async ({ params }: { params: Params }) => {
	const { locale, slug } = await params;
	const activity = findActivity(slug);
	return activity ? pageMetadata(locale, activity.href) : {};
};

export default async function Page({ params }: { params: Params }) {
	const activity = findActivity((await params).slug);
	if (!activity) notFound();
	return <ActivityPage activity={activity} />;
}
