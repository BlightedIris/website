import { Navbar, NavbarStyle } from "../components/navbar";
import { Experience as ExperienceComponent, ExperienceStyle } from "../components/experience";
import { get_json } from "../utils/json";
import { join } from "path";

export function Experience() {
	const professional = get_json(join("data", "id.json"))["professional"];
	return (
		<html>
		<head>
			<link rel="stylesheet" href="/styles/styles.css"/>
			<NavbarStyle />
			<ExperienceStyle />
		</head>
		<body>
		<canvas id="background"></canvas>
		<div class="page">
			<Navbar current="/experience" />
			<section class="professional">
				<h2>{professional["title"]}</h2>
				<p>{professional["text"]}</p>
			</section>
			<ExperienceComponent />
		</div>
		</body>
		</html>
	)
}
