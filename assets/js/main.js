const projectCards = Array.from(document.querySelectorAll(".project-list > .card"));
const projectFilters = document.querySelectorAll(".button-filter");

function matchesProjectFilter(card, tag) {
  return tag === "all" || card.classList.contains(tag);
}

function filterSelection(tag, visibleCount) {
  projectCards.forEach((card) => {
    card.hidden = !matchesProjectFilter(card, tag);
  });

  projectFilters.forEach((button) => {
    const isSelected = button.dataset.filter === tag;
    button.setAttribute("aria-pressed", String(isSelected));
  });

  const projectLabel = visibleCount === 1 ? "project" : "projects";
  document.querySelector(".project-filter-status").textContent = `${visibleCount} ${projectLabel} shown`;
}

projectFilters.forEach((button) => {
  const tag = button.dataset.filter;
  const visibleCount = projectCards.filter((card) => matchesProjectFilter(card, tag)).length;
  const badge = document.createElement("span");
  badge.className = "filter-count";
  badge.textContent = visibleCount;
  button.append(badge);
  button.addEventListener("click", () => filterSelection(tag, visibleCount));
});

