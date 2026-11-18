import { Navbar } from "../components/navbar";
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
			<link rel="stylesheet" href="/styles/profile.css"/>
			<link rel="stylesheet" href="/timeline.css"/>
			<script type="module" src="/timeline.js"></script>
		</head>
		<body>
		<div>
			<a href="/"><img class="home" src="/data/images/logo.png"/></a>
			<Navbar />
			<ProfileComponent id={id} />
			<SkillsComponent skills={skills} />
		</div>
		</body>
		</html>
	)
}
