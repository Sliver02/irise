import { PEOPLE, personSlug } from "@/common/people";
import { pageMetadata } from "@/common/seo";
import { PersonPage } from "@/components/sections/PersonPage";
import { notFound } from "next/navigation";

type Params = Promise<{ locale: string; slug: string }>;

const findPerson = (slug: string) => PEOPLE.find((p) => personSlug(p) === slug);

export const dynamicParams = false;

export const generateStaticParams = () => PEOPLE.map((p) => ({ slug: personSlug(p) }));

export const generateMetadata = async ({ params }: { params: Params }) => {
	const { locale, slug } = await params;
	const person = findPerson(slug);
	return person ? pageMetadata(locale, person.href) : {};
};

export default async function Page({ params }: { params: Params }) {
	const person = findPerson((await params).slug);
	if (!person) notFound();
	return <PersonPage person={person} />;
}
