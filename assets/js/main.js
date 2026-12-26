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

document.querySelectorAll(".pipeline-diagram").forEach((diagram) => {
  const controls = diagram.querySelector(".pipeline-steps");
  const stages = controls.querySelectorAll("button");
  const details = diagram.querySelectorAll(".pipeline-detail");

  function showStage(stage) {
    const selectedId = stage.getAttribute("aria-controls");
    stages.forEach((button) => button.setAttribute("aria-pressed", String(button === stage)));
    details.forEach((detail) => {
      detail.hidden = detail.id !== selectedId;
    });
  }

  stages.forEach((stage) => stage.addEventListener("click", () => showStage(stage)));
  showStage(stages[0]);
  controls.hidden = false;
});

const aboutRobot = document.querySelector(".about-robot");
if (aboutRobot) {
  const wave = () => aboutRobot.classList.add("is-waving");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const greeting = window.setTimeout(() => {
    if (!reducedMotion.matches) wave();
  }, 700);

  aboutRobot.addEventListener("click", () => {
    window.clearTimeout(greeting);
    wave();
  });
  aboutRobot.querySelector(".robot-arm").addEventListener("animationend", () => {
    aboutRobot.classList.remove("is-waving");
  });
}

