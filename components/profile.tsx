export function ProfileComponent({ id }: { id: any }) {
	// "<" is escaped so text like "</script>" inside the data can't end the tag early.
	const story = JSON.stringify(id["story"]).replace(/</g, "\\u003c");
	return (
		<div id="profile" class="section Profile">
			<h3 class="description">{id["description"]}</h3>
			<div id="timeline"></div>
			<script type="application/json" id="timeline-data" dangerouslySetInnerHTML={{ __html: story }} />
		</div>
	)
}
