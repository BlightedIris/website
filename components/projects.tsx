// Projects: a grid of cards (screenshot, name, category tag, description, link), with a filter
// bar to pick which categories to show. "All" shows everything in a random order (shuffled on every
// page load); picking categories shows them in the order they're written in the data files, so the
// first projects in each file are the ones highlighted.
//
// Data: one JSON file per category in data/projects/, shaped { "<category>": [ ...projects ] }.
// Empty files are skipped, and categories with no projects don't get a filter button.
// Screenshots go in data/images/projects/; a card without one shows its name on a deep red panel.
//
// Usage: <ProjectsStyle /> in <head>, <ProjectsComponent /> in the page.

import { existsSync, readdirSync, readFileSync } from "fs";
import { join } from "path";

interface Project {
	name: string
	description: string
	image?: string   // file name in data/images/projects/
	source?: string  // link to the project, if any
}

interface Entry extends Project {
	category: string
	order: number // position in the data files, used when a category is selected
}

const IMAGE_DIR = ["data", "images", "projects"];

export function ProjectsStyle() {
	return (
		<>
			<link rel="stylesheet" href="/styles/projects.css" />
			<script type="module" src="/scripts/projects.js"></script>
		</>
	);
}

function load_projects() {
	const root = Bun.env.ROOT_DIR!;
	const dir = join(root, "data", "projects");
	const entries: Entry[] = [];
	const categories: string[] = [];
	for (const file of readdirSync(dir).filter((f) => f.endsWith(".json")).sort()) {
		const text = readFileSync(join(dir, file), "utf8").trim();
		if (!text) continue; // empty category file
		const data: Record<string, Project[]> = JSON.parse(text);
		for (const [category, projects] of Object.entries(data)) {
			if (!projects.length) continue;
			categories.push(category);
			for (const project of projects) entries.push({ ...project, category, order: entries.length });
		}
	}
	return { entries, categories };
}

// Fisher–Yates shuffle: a fair random order, different on every request.
function shuffle<T>(items: T[]) {
	for (let i = items.length - 1; i > 0; i--) {
		const j = Math.floor(Math.random() * (i + 1));
		[items[i], items[j]] = [items[j]!, items[i]!];
	}
	return items;
}

function image_url(image?: string) {
	if (!image) return undefined;
	const exists = existsSync(join(Bun.env.ROOT_DIR!, ...IMAGE_DIR, image));
	return exists ? `/${IMAGE_DIR.join("/")}/${image}` : undefined;
}

const capitalise = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

export function ProjectsComponent() {
	const { entries, categories } = load_projects();
	return (
		<section class="projects" data-projects>
			{/* Filter bar: none selected = show everything */}
			<div class="projects-filter" role="group" aria-label="Filter projects by category">
				<button class="projects-chip" data-category="" aria-pressed="true">All</button>
				{categories.map((category) => (
					<button class="projects-chip" data-category={category} aria-pressed="false">{capitalise(category)}</button>
				))}
			</div>

			<ul class="projects-grid">
				{shuffle(entries).map((project) => {
					const image = image_url(project.image);
					return (
						<li class="project-card" data-category={project.category} data-order={project.order}>
							<div class="project-image">
								{image
									? <img src={image} alt={`Screenshot of ${project.name}`} loading="lazy" />
									: <span class="project-image-placeholder" aria-hidden="true">{project.name}</span>}
							</div>
							<div class="project-text">
								<div class="project-heading">
									<h3>{project.name}</h3>
									<span class="project-tag">{capitalise(project.category)}</span>
								</div>
								<p>{project.description}</p>
								{project.source && (
									<a class="project-link" href={project.source} target="_blank" rel="noopener">View project →</a>
								)}
							</div>
						</li>
					);
				})}
			</ul>
		</section>
	);
}
