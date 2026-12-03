import { Navbar, NavbarStyle } from "../components/navbar";
import { Experience, ExperienceStyle } from "../components/experience";
import { SkillsComponent, SkillsStyle } from "../components/skills"
import { Timeline, TimelineStyle, type StoryItem } from "../components/timeline";
import { get_json } from "../utils/json";
import { join } from "path"

// Profile page, top to bottom: the "Generalist..." statement, the career timeline, the professional
// description, skills, and the personal journey (the story timeline).
export function Profile() {
	// Read on every request, so edits to the JSON show up on refresh.
	const skills = get_json(join("data", "skills.json"));
	const id = get_json(join("data", "id.json"));
	const professional = id["professional"];
	return (
		<html>
		<head>
			<link rel="stylesheet" href="/styles/styles.css"/>
			<NavbarStyle />
			<link rel="stylesheet" href="/styles/profile.css"/>
			<TimelineStyle />
			<ExperienceStyle />
			<SkillsStyle />
		</head>
		<body>
		<canvas id="background"></canvas>
		<div class="page">
			<Navbar current="/profile" />
			<h3 class="description">{id["description"]}</h3>
			<Experience />
			<h2 class="band-title">{professional["title"]}</h2>
			<section class="professional">
				<div class="professional-card">
					{/* The site logo, unless "image" (and "imageAlt") are set under "professional" in data/id.json */}
					<div class="professional-card-image">
						<img src={professional["image"] ?? "/data/images/logo.png"} alt={professional["imageAlt"] ?? ""} />
					</div>
					<div class="professional-card-text">
						<p>{professional["text"]}</p>
					</div>
				</div>
			</section>
			<h2 class="band-title">Skills</h2>
			<SkillsComponent skills={skills} />
			<h2 class="band-title">Personal Journey</h2>
			<Timeline items={id["story"] as StoryItem[]} />
		</div>
		</body>
		</html>
	)
}
