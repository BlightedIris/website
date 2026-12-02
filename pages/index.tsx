import { readdirSync } from "fs";
import { HeaderComponent } from "../components/header"
import { join } from "path"
import { get_json } from "../utils/json";
import { Navbar, NavbarStyle } from "../components/navbar";

export function Index() {
	if (Bun.env.ROOT_DIR == null) {
		throw new Error("ROOT_DIR environment variable not set!")
	}
	const id = get_json(join("data", "id.json"));
	const companies = readdirSync(join(Bun.env.ROOT_DIR, "data", "companies"));
	const projects = readdirSync(join(Bun.env.ROOT_DIR, "data", "projects"));
	return (
		<html>
			<head>
				<link rel="stylesheet" href="/styles/styles.css"></link>
				<NavbarStyle />
				<script type="module" src="/scripts/background.js"></script>
			</head>
			<body>
				<canvas id="background"></canvas>
				<Navbar current="/" />
				<HeaderComponent id={id} />
			</body>
		</html>

	)
}
