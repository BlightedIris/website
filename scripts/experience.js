// Behaviour for components/experience.tsx: the date rail follows the card being read,
// and clicking a date or arrow scrolls to that card.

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

for (const root of document.querySelectorAll("[data-experience]")) {
  const dates = [...root.querySelectorAll(".experience-date")]
  const cards = [...root.querySelectorAll(".experience-card")]
  const line = root.querySelector(".experience-line")
  const [prev, next] = root.querySelectorAll(".experience-rail .timeline-arrow")
  const count = cards.length
  let current = -1

  // Move the rail to `index` (no scrolling)
  function show(index) {
    if (index === current) return
    current = index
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
    cards.forEach((card, i) => card.toggleAttribute("data-current", i === current))

    const { from, to, fade_start, fade_end } = line_extent(current, count)
    line.style.setProperty("--from", from)
    line.style.setProperty("--to", to)
    line.style.setProperty("--fade-start", fade_start)
    line.style.setProperty("--fade-end", fade_end)
    prev.hidden = current === 0
    next.hidden = current === count - 1
  }

  // Scroll the page to a card. The rail moves to it straight away, and ignores scrolling
  // until the scroll finishes, so it doesn't flick through the cards in between.
  let locked = false
  function go(index) {
    index = Math.max(0, Math.min(count - 1, index))
    show(index)
    locked = true
    const unlock = () => { locked = false }
    window.addEventListener("scrollend", unlock, { once: true })
    setTimeout(unlock, 1200) // in case the page didn't need to scroll at all (no scrollend event)
    cards[index].scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "center" })
  }

  // The current card is the one whose middle is closest to the middle of the window.
  function update() {
    if (locked) return
    const middle = window.innerHeight / 2
    let index = 0, best = Infinity
    cards.forEach((card, i) => {
      const r = card.getBoundingClientRect()
      const distance = Math.abs(r.top + r.height / 2 - middle)
      if (distance < best) { best = distance; index = i }
    })
    show(index)
  }

  prev.addEventListener("click", () => go(current - 1))
  next.addEventListener("click", () => go(current + 1))
  for (const date of dates) date.addEventListener("click", () => go(Number(date.dataset.index)))

  window.addEventListener("scroll", update, { passive: true })
  window.addEventListener("resize", update)
  update()
  root.toggleAttribute("data-ready", true) // only fade the other cards once the script is running
}
