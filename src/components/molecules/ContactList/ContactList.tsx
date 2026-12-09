import type { Contact } from "@/common/people";
import { Doodle, type DoodleName } from "@/components/atoms/Doodle";
import classNames from "classnames";
import styles from "./ContactList.module.scss";

const ICON: Record<Contact["kind"], DoodleName> = {
	instagram: "instagram",
	website: "globe",
	phone: "phone",
	email: "mail",
};

export interface ContactListProps {
	contacts: Contact[];
	className?: string;
}

/** A professional's own channels: the visitor books with them directly. */
export const ContactList = ({ contacts, className }: ContactListProps) => (
	<ul className={classNames(styles.list, className)}>
		{contacts.map(({ kind, href, label }) => {
			const external = kind === "instagram" || kind === "website";
			return (
				<li key={href}>
					<a
						href={href}
						className={styles.link}
						{...(external && { target: "_blank", rel: "noopener noreferrer" })}
					>
						<Doodle name={ICON[kind]} className={styles.icon} />
						{label}
					</a>
				</li>
			);
		})}
	</ul>
);
