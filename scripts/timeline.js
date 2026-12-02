// Behaviour for components/timeline.tsx: moves the "current" item and updates every
// date and card's --pos (distance from current). The CSS does the rest.

const EDGE = 2 // keep in sync with EDGE in the component and --edge in the CSS

// Where the gold line starts and ends, in slots relative to the current date,
// and whether each end fades out (because the story continues past the visible dates).
function line_extent(current, count) {
  const before = current >= 2
  const after = current <= count - 3
  const from = before ? -EDGE : current >= 1 ? -1 : 0
  const to = after ? EDGE : current <= count - 2 ? 1 : 0
  return { from, to, fade_start: before ? 1 : 0, fade_end: after ? 1 : 0 }
}

for (const root of document.querySelectorAll("[data-timeline]")) {
  const dates = [...root.querySelectorAll(".timeline-date")]
  const cards = [...root.querySelectorAll(".timeline-card")]
  const line = root.querySelector(".timeline-line")
  const [prev, next] = root.querySelectorAll(".timeline-arrow")
  const count = dates.length
  let current = Number(root.dataset.current) || 0

  function show(index) {
    current = Math.max(0, Math.min(count - 1, index))
    root.dataset.current = current

    dates.forEach((date, i) => {
      const pos = i - current
      date.style.setProperty("--pos", pos)
      date.toggleAttribute("data-far", Math.abs(pos) > 1)
      const button = date.querySelector("button")
      if (pos === 0) button.setAttribute("aria-current", "step")
      else button.removeAttribute("aria-current")
      button.tabIndex = Math.abs(pos) <= 1 ? 0 : -1
    })

    cards.forEach((card, i) => {
      const pos = i - current
      card.style.setProperty("--pos", pos)
      card.toggleAttribute("data-far", Math.abs(pos) > 1)
      card.toggleAttribute("data-current", pos === 0)
      card.querySelector(".timeline-card-body").inert = pos !== 0
    })

    const { from, to, fade_start, fade_end } = line_extent(current, count)
    line.style.setProperty("--from", from)
    line.style.setProperty("--to", to)
    line.style.setProperty("--fade-start", fade_start)
    line.style.setProperty("--fade-end", fade_end)

    prev.hidden = current === 0
    next.hidden = current === count - 1
  }

  // Arrow buttons
  prev.addEventListener("click", () => show(current - 1))
  next.addEventListener("click", () => show(current + 1))

  // Clicking a date, or a neighbouring card, moves to it
  for (const el of [...dates, ...cards]) {
    el.addEventListener("click", () => show(Number(el.dataset.index)))
  }

  // Left / right arrow keys while the timeline has focus
  root.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") { show(current - 1); e.preventDefault() }
    if (e.key === "ArrowRight") { show(current + 1); e.preventDefault() }
  })

  // Swipe on touch screens
  let start_x = null
  root.addEventListener("pointerdown", (e) => { if (e.pointerType !== "mouse") start_x = e.clientX })
  root.addEventListener("pointerup", (e) => {
    if (start_x === null) return
    const dx = e.clientX - start_x
    start_x = null
    if (Math.abs(dx) > 40) show(current + (dx < 0 ? 1 : -1))
  })
}
