// Experience: a vertical timeline. Full-detail role cards scroll down the page and snap so the
// current card sits in the middle of the screen; beside them, a date rail stays centred on screen
// and follows the current card.
// The rail follows the same rules as the Profile timeline: three dates at a time
// (previous, current, next), the line stops at the first and last dot, and arrows
// appear only when there's more in that direction.
//
// Data: one JSON file per company in data/companies/, each with one or more roles.
// Usage: <ExperienceStyle /> in <head>, <Experience /> in the page.

import { readdirSync } from "fs";
import { join } from "path";
import { get_json } from "../utils/json";

interface Role {
	name: string
	service_start: string // e.g. "Nov. 2024" or "Jul 2022"
	service_end: string
	functions: string[]
}

interface CompanyFile {
	company: { name: string, picture: string, website: string }
	roles: Role[]
}

interface Entry {
	company: string
	website: string
	picture: string
	role: Role
	year: string   // shown on the rail
	sort_key: number
}

export function ExperienceStyle() {
	return (
		<>
			<link rel="stylesheet" href="/styles/timeline.css" />
			<link rel="stylesheet" href="/styles/experience.css" />
			<script type="module" src="/scripts/experience.js"></script>
		</>
	);
}

const MONTHS = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"];

// "Nov. 2024" -> { year: "2024", key: 2024*12 + 10 }
function parse_month(text: string) {
	const [month = "", year = "0"] = text.replace(".", "").trim().split(/\s+/);
	const m = Math.max(0, MONTHS.indexOf(month.slice(0, 3).toLowerCase()));
	return { year, key: Number(year) * 12 + m };
}

// Every role from every company, most recent first.
function load_entries(): Entry[] {
	const dir = join(Bun.env.ROOT_DIR!, "data", "companies");
	const entries: Entry[] = [];
	for (const file of readdirSync(dir).filter((f) => f.endsWith(".json"))) {
		const data: CompanyFile = get_json(join("data", "companies", file));
		for (const role of data.roles) {
			const start = parse_month(role.service_start);
			entries.push({
				company: data.company.name,
				website: data.company.website,
				picture: `/data/images/${data.company.picture}`,
				role,
				year: start.year,
				sort_key: start.key,
			});
		}
	}
	return entries.sort((a, b) => b.sort_key - a.sort_key);
}

const START = 0;
const EDGE = 2;
function line_extent(current: number, count: number) {
	const before = current >= 2; // more dates beyond the previous one
	const after = current <= count - 3; // more dates beyond the next one
	const from = before ? -EDGE : current >= 1 ? -1 : 0;
	const to = after ? EDGE : current <= count - 2 ? 1 : 0;
	// --fade-*: 1 where the line runs on past the visible dates, so that end fades out
	return { "--from": from, "--to": to, "--fade-start": before ? 1 : 0, "--fade-end": after ? 1 : 0 };
}

function Chevron({ direction }: { direction: "up" | "down" }) {
	return (
		<svg viewBox="0 0 24 24" aria-hidden="true">
			<path d={direction === "up" ? "M5 15l7-7 7 7" : "M5 9l7 7 7-7"} />
		</svg>
	);
}

export function Experience() {
	const entries = load_entries();
	const last = entries.length - 1;
	return (
		<section class="experience" data-experience data-current={START}>
			<h2 class="experience-title">Career</h2>

			<div class="experience-layout">
				{/* Date rail: stays on screen while the cards scroll */}
				<nav class="experience-rail" aria-label="Experience timeline">
					<button class="timeline-arrow" data-step="-1" aria-label="Previous role" hidden={START === 0}>
						<Chevron direction="up" />
					</button>
					<div class="experience-stage">
						<div class="experience-line" style={line_extent(START, entries.length)} aria-hidden="true" />
						<ol class="experience-dates">
							{entries.map((entry, i) => (
								<li class="experience-date" style={{ "--pos": i - START }} data-index={i} data-far={Math.abs(i - START) > 1 || undefined}>
									<button aria-current={i === START ? "step" : undefined} tabindex={Math.abs(i - START) <= 1 ? 0 : -1}>
										<span class="timeline-dot" aria-hidden="true" />
										<span class="timeline-year">{entry.year}</span>
									</button>
								</li>
							))}
						</ol>
					</div>
					<button class="timeline-arrow" data-step="1" aria-label="Next role" hidden={START === last}>
						<Chevron direction="down" />
					</button>
				</nav>

				{/* Role cards, full detail */}
				<ol class="experience-cards">
					{entries.map((entry, i) => (
						<li class="experience-card" id={`role-${i}`} data-index={i}>
							<div class="experience-card-image">
								<img src={entry.picture} alt={`${entry.company} logo`} loading="lazy" />
							</div>
							<div class="experience-card-text">
								<h3>{entry.role.name}</h3>
								<p class="experience-meta">
									<a href={entry.website}>{entry.company}</a>
									<span aria-hidden="true"> · </span>
									{entry.role.service_start} – {entry.role.service_end}
								</p>
								<ul>
									{entry.role.functions.map((f) => <li>{f}</li>)}
								</ul>
							</div>
						</li>
					))}
				</ol>
			</div>
		</section>
	);
}
