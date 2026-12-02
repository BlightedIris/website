// Behaviour for components/projects.tsx: category filter.
// Click categories to show only those (several can be on at once); "All" clears the selection.
// "All" keeps the random order the page was served with; a selection shows the cards in the
// order they appear in the data files (categories in filter-bar order), to highlight the first ones.

for (const root of document.querySelectorAll("[data-projects]")) {
  const chips = [...root.querySelectorAll(".projects-chip")]
  const all = chips.find((chip) => chip.dataset.category === "")
  const grid = root.querySelector(".projects-grid")
  const cards = [...root.querySelectorAll(".project-card")] // shuffled order, as served
  const in_data_order = [...cards].sort((a, b) => Number(a.dataset.order) - Number(b.dataset.order))
  const selected = new Set()

  function apply() {
    // Put the cards in the right order (moving an element to the end keeps it in the page)
    for (const card of selected.size === 0 ? cards : in_data_order) grid.append(card)

    all.setAttribute("aria-pressed", String(selected.size === 0))
    for (const chip of chips) {
      if (chip !== all) chip.setAttribute("aria-pressed", String(selected.has(chip.dataset.category)))
    }
    for (const card of cards) {
      const visible = selected.size === 0 || selected.has(card.dataset.category)
      if (visible && card.hidden) {
        // restart the fade-in for cards that come back
        card.style.animation = "none"
        card.offsetHeight
        card.style.animation = ""
      }
      card.hidden = !visible
    }
  }

  for (const chip of chips) {
    chip.addEventListener("click", () => {
      const category = chip.dataset.category
      if (category === "") selected.clear()
      else if (selected.has(category)) selected.delete(category)
      else selected.add(category)
      apply()
    })
  }
}
