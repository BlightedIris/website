import { Navbar, NavbarStyle } from "../components/navbar";
import { ProjectsComponent, ProjectsStyle } from "../components/projects";

export function Projects() {
	return (
		<html>
		<head>
			<link rel="stylesheet" href="/styles/styles.css"/>
			<NavbarStyle />
			<ProjectsStyle />
		</head>
		<body>
		<canvas id="background"></canvas>
		<div class="page">
			<Navbar current="/projects" />
			<ProjectsComponent />
		</div>
		</body>
		</html>
	)
}
