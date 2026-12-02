// Skills: one card per category, side by side, with the 1-5 scale as a legend card underneath.
// Each skill's level is drawn as five squares, filled up to the level.
//
// Usage: <SkillsStyle /> in <head>, <SkillsComponent skills={...} /> in the page.

interface Skill {
	name: string
	level: number
}

interface Category {
	name: string
	item: Skill[]
}

interface Skills {
	scale: string[]
	categories: Category[]
}

export function SkillsStyle() {
	return <link rel="stylesheet" href="/styles/skills.css" />
}

// Five squares, the first `level` filled. The text description is in the tooltip and for screen readers.
function Level({ level, max, description }: { level: number, max: number, description?: string }) {
	const label = `${level} of ${max}${description ? `: ${description}` : ""}`
	return (
		<span class="skill-level" role="img" aria-label={label} title={label}>
			{Array.from({ length: max }, (_, i) => (
				<span class={i < level ? "filled" : ""} />
			))}
		</span>
	)
}

export function SkillsComponent({ skills }: { skills: Skills }) {
	const max = skills.scale.length
	return (
		<section class="skills">
			<h2 class="skills-title">Skills</h2>

			<div class="skills-grid">
				{skills.categories.map((category) => (
					<div class="skills-card">
						<h3>{category.name}</h3>
						<ul>
							{category.item.map((skill) => (
								<li>
									<span class="skill-name">{skill.name}</span>
									<Level level={skill.level} max={max} description={skills.scale[skill.level - 1]} />
								</li>
							))}
						</ul>
					</div>
				))}
			</div>

			<div class="skills-card skills-scale">
				{skills.scale.map((description, i) => (
					<>
						{i > 0 && <span class="skills-scale-divider" aria-hidden="true">/</span>}
						<span class="skills-scale-step">
							<Level level={i + 1} max={max} />
							<span>{description}</span>
						</span>
					</>
				))}
			</div>
		</section>
	)
}
