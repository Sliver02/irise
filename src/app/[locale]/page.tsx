import { Activities } from "@/components/sections/Activities";
import { Hero } from "@/components/sections/Hero";
import { Newsletter } from "@/components/sections/Newsletter";
import { People } from "@/components/sections/People";
import { Space } from "@/components/sections/Space";
import { Timetable } from "@/components/sections/Timetable";

export default function Page() {
	return (
		<>
			<Hero />
			<Activities />
			<Space />
			<People />
			<Timetable />
			<Newsletter />
		</>
	);
}
