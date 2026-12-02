import { Navbar, NavbarStyle } from "../components/navbar";
import { ProfileComponent } from "../components/profile"
import { SkillsComponent, SkillsStyle } from "../components/skills"
import { TimelineStyle } from "../components/timeline";
import { get_json } from "../utils/json";
import { join } from "path"

export function Profile() {
	// Read on every request, so edits to the JSON show up on refresh.
	const skills = get_json(join("data", "skills.json"));
	const id = get_json(join("data", "id.json"));
	return (
		<html>
		<head>
			<link rel="stylesheet" href="/styles/styles.css"/>
			<NavbarStyle />
			<link rel="stylesheet" href="/styles/profile.css"/>
			<TimelineStyle />
			<SkillsStyle />
		</head>
		<body>
		<canvas id="background"></canvas>
		<div class="page">
			<Navbar current="/profile" />
			<ProfileComponent id={id} />
			<SkillsComponent skills={skills} />
		</div>
		</body>
		</html>
	)
}
