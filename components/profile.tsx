import { Timeline, type StoryItem } from "./timeline";

export function ProfileComponent({ id }: { id: any }) {
	return (
		<div id="profile" class="section Profile">
			<h3 class="description">{id["description"]}</h3>
			<Timeline items={id["story"] as StoryItem[]} />
		</div>
	)
}
