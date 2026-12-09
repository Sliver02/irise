export interface CollaborationTemplateProps {
	name: string;
	email: string;
	organization?: string;
	message: string;
	/** Site language the visitor wrote from, so the reply can be in the same language. */
	locale: string;
}

/** Email body for the collaboration form on /collaborations. Rendered with renderToStaticMarkup. */
const CollaborationTemplate: React.FC<Readonly<CollaborationTemplateProps>> = ({
	name,
	email,
	organization,
	message,
	locale,
}) => (
	<div>
		<h1>Nuova proposta di collaborazione — spazioirise.com</h1>

		<p>
			<strong>Nome:</strong> {name}
			<br />
			<strong>Email:</strong> <a href={`mailto:${email}`}>{email}</a>
			<br />
			<strong>Attività o sito:</strong> {organization || "-"}
			<br />
			<strong>Lingua del sito:</strong> {locale.toUpperCase()}
		</p>

		<h2>Messaggio</h2>
		<p style={{ whiteSpace: "pre-wrap" }}>{message}</p>
	</div>
);

export default CollaborationTemplate;
