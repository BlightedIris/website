import { Navbar, NavbarStyle } from "../components/navbar";
import { ProfileComponent } from "../components/profile"
import { SkillsComponent } from "../components/skills"
import { get_json } from "../utils/json";
import { join } from "path"

const skills = get_json(join("data", "skills.json"));
const id = get_json(join("data", "id.json"));

export function Profile() {
	return (
		<html>
		<head>
			<link rel="stylesheet" href="/styles/styles.css"/>
			<NavbarStyle />
			<link rel="stylesheet" href="/styles/profile.css"/>
			<link rel="stylesheet" href="/timeline.css"/>
			<script type="module" src="/timeline.js"></script>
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
