// Story timeline: three dates at a time (previous, current, next) on a gold line, with the
// current card centred and its neighbours peeking in at the edges.
//
// The server renders the first item as current, so the page looks right before any script runs.
// scripts/timeline.js then handles the arrows, clicks, keyboard and swipes.
//
// Usage: <TimelineStyle /> in <head>, <Timeline items={...} /> in the page.

export interface StoryItem {
	title: string;            // shown on the date label, e.g. "2013"
	cardTitle: string;
	cardDetailedText: string; // may contain HTML links
	image?: string;           // shown beside the text
	imageAlt?: string;
	imageFit?: "cover" | "contain"; // "cover" fills the panel (photos, screenshots); default "contain" centres it (logos)
}

export function TimelineStyle() {
	return (
		<>
			<link rel="stylesheet" href="/styles/timeline.css" />
			<script type="module" src="/scripts/timeline.js"></script>
		</>
	);
}

const START = 0;

// Where the gold line starts and ends, in date slots relative to the current date.
// It stops at the last dot that exists, and runs out to the arrow when there's more beyond.
// Keep in sync with line_extent() in scripts/timeline.js.
const EDGE = 2;
function line_extent(current: number, count: number) {
	const before = current >= 2; // more dates beyond the previous one
	const after = current <= count - 3; // more dates beyond the next one
	const from = before ? -EDGE : current >= 1 ? -1 : 0;
	const to = after ? EDGE : current <= count - 2 ? 1 : 0;
	// --fade-*: 1 where the line runs on past the visible dates, so that end fades out
	return { "--from": from, "--to": to, "--fade-start": before ? 1 : 0, "--fade-end": after ? 1 : 0 };
}

function Chevron({ direction }: { direction: "left" | "right" }) {
	return (
		<svg viewBox="0 0 24 24" aria-hidden="true">
			<path d={direction === "left" ? "M15 5l-7 7 7 7" : "M9 5l7 7-7 7"} />
		</svg>
	);
}

export function Timeline({ items }: { items: StoryItem[] }) {
	const last = items.length - 1;
	return (
		<section class="timeline" data-timeline data-current={START} aria-roledescription="timeline" tabindex={0}>
			<div class="timeline-track">
				<button class="timeline-arrow" data-step="-1" aria-label="Previous" hidden={START === 0}>
					<Chevron direction="left" />
				</button>

				<div class="timeline-stage">
					<div class="timeline-line" style={line_extent(START, items.length)} aria-hidden="true" />
					<ol class="timeline-dates">
						{items.map((item, i) => (
							<li class="timeline-date" style={{ "--pos": i - START }} data-index={i} data-far={Math.abs(i - START) > 1 || undefined}>
								<button aria-current={i === START ? "step" : undefined} tabindex={Math.abs(i - START) <= 1 ? 0 : -1}>
									<span class="timeline-dot" aria-hidden="true" />
									<span class="timeline-year">{item.title}</span>
								</button>
							</li>
						))}
					</ol>
				</div>

				<button class="timeline-arrow" data-step="1" aria-label="Next" hidden={START === last}>
					<Chevron direction="right" />
				</button>
			</div>

			<ol class="timeline-cards">
				{items.map((item, i) => (
					<li class="timeline-card" style={{ "--pos": i - START }} data-index={i} data-current={i === START || undefined} data-far={Math.abs(i - START) > 1 || undefined}>
						{/* inert: neighbouring cards can be clicked to move to them, but their links can't be tabbed into */}
						<article class="timeline-card-body" inert={i !== START}>
							{item.image && (
								<div class={`timeline-card-image ${item.imageFit === "cover" ? "cover" : "contain"}`}>
									<img src={item.image} alt={item.imageAlt ?? ""} loading="lazy" />
								</div>
							)}
							<div class="timeline-card-text">
								<h3>{item.cardTitle}</h3>
								<p dangerouslySetInnerHTML={{ __html: item.cardDetailedText }} />
							</div>
						</article>
					</li>
				))}
			</ol>
		</section>
	);
}
