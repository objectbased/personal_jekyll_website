const projectCards = Array.from(document.querySelectorAll(".project-list > .card"));
const projectFilters = document.querySelectorAll(".project-toolbar .button-filter");

async function typeTerminalWords(output) {
  const text = output.querySelector(".terminal-word");
  const pause = (ms) => new Promise((resolve) => window.setTimeout(resolve, ms));

  await pause(900);
  output.classList.add("is-typing");
  for (const word of ["security", "logging", "ai", "data", "governance"]) {
    for (const letter of word) {
      text.textContent += letter;
      await pause(180);
    }
    await pause(850);
    while (text.textContent) {
      text.textContent = text.textContent.slice(0, -1);
      await pause(130);
    }
    await pause(250);
  }
  output.classList.remove("is-typing");
}

const terminalOutput = document.querySelector(".terminal-output");
if (terminalOutput) typeTerminalWords(terminalOutput);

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

const projectBack = document.querySelector(".project-back");
if (projectBack) {
  const projectList = document.querySelector(".project-list");
  const projectToolbar = document.querySelector(".project-toolbar");
  let activeCard;
  let gridScroll;
  let changingView = false;

  function transitionProject(card, update) {
    if (changingView) return;
    changingView = true;
    const start = card.getBoundingClientRect();
    const previous = card.cloneNode(true);
    card.classList.add("project-transition");
    update();
    const end = card.getBoundingClientRect();
    const next = card.cloneNode(true);
    next.classList.remove("project-transition");

    const shell = document.createElement("div");
    shell.className = "card project-motion";
    shell.inert = true;
    shell.setAttribute("aria-hidden", "true");
    previous.style.width = `${start.width}px`;
    previous.style.height = `${start.height}px`;
    next.style.width = `${end.width}px`;
    next.style.height = `${end.height}px`;
    shell.append(previous, next);
    document.body.append(shell);

    const bounds = ({ left, top, width, height }) => ({
      left: `${left}px`, top: `${top}px`, width: `${width}px`, height: `${height}px`
    });
    const duration = 500;
    const animation = shell.animate([bounds(start), bounds(end)], {
      duration, easing: "cubic-bezier(0.4, 0, 0.2, 1)", fill: "both"
    });
    previous.animate([{ opacity: 1 }, { opacity: 0, offset: 0.4 }, { opacity: 0 }], {
      duration, fill: "both"
    });
    next.animate([{ opacity: 0 }, { opacity: 0, offset: 0.35 }, { opacity: 1 }], {
      duration, fill: "both"
    });
    animation.finished.then(cleanup, cleanup);

    function cleanup() {
      shell.remove();
      card.classList.remove("project-transition");
      changingView = false;
    }
  }

  function showGrid() {
    if (!activeCard) return;

    const opener = activeCard.querySelector(".project-open");
    transitionProject(activeCard, () => {
      activeCard.classList.remove("is-expanded");
      activeCard = undefined;
      projectList.classList.remove("has-expanded-card");
      projectToolbar.hidden = false;
      projectBack.hidden = true;
      opener.hidden = false;
      opener.focus({ preventScroll: true });
      window.scrollTo(0, gridScroll);
    });
  }

  projectCards.forEach((card) => {
    const opener = card.querySelector(".project-open");
    opener.hidden = false;
    opener.addEventListener("click", () => transitionProject(card, () => {
      gridScroll = window.scrollY;
      activeCard = card;
      card.classList.add("is-expanded");
      projectList.classList.add("has-expanded-card");
      projectToolbar.hidden = true;
      opener.hidden = true;
      projectBack.hidden = false;
      if (card.offsetHeight > window.innerHeight) {
        card.focus({ preventScroll: true });
        projectBack.scrollIntoView({ block: "start", behavior: "instant" });
      } else {
        projectBack.focus({ preventScroll: true });
        projectBack.scrollIntoView({ block: "nearest" });
      }
    }));
  });

  projectBack.addEventListener("click", showGrid);
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !event.defaultPrevented) showGrid();
  });
}

const starsByOwner = new Map();
document.querySelectorAll(".card-stars").forEach((badge) => {
  const repoUrl = new URL(badge.closest(".card").querySelector(".card-source").href);
  if (repoUrl.hostname !== "github.com") return;

  const repo = repoUrl.pathname.match(/^\/([\w-]+)\/([\w.-]+)\/?$/);
  if (!repo) return;

  const owner = repo[1].toLowerCase();
  if (!starsByOwner.has(owner)) starsByOwner.set(owner, []);
  starsByOwner.get(owner).push({ badge, name: repo[2].toLowerCase() });
});

const compactStars = new Intl.NumberFormat(undefined, { notation: "compact", maximumFractionDigits: 1 });

async function loadRepositoryStars(owner, badges) {
  try {
    let pending = badges;
    for (let page = 1; pending.length > 0; page += 1) {
      const response = await fetch(`https://api.github.com/users/${owner}/repos?per_page=100&page=${page}`);
      if (!response.ok) return;

      const repos = await response.json();
      const counts = new Map(repos.map((repo) => [repo.name.toLowerCase(), repo.stargazers_count]));
      pending = pending.filter(({ badge, name }) => {
        const stars = counts.get(name);
        if (!Number.isInteger(stars)) return true;

        const label = `${stars.toLocaleString()} GitHub ${stars === 1 ? "star" : "stars"}`;
        badge.querySelector(".card-stars-count").textContent = compactStars.format(stars);
        badge.setAttribute("aria-label", label);
        badge.title = label;
        badge.hidden = false;
        return false;
      });

      if (repos.length < 100) return;
    }
  } catch {
    // Star counts are optional when GitHub is unavailable.
  }
}

starsByOwner.forEach((badges, owner) => loadRepositoryStars(owner, badges));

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

