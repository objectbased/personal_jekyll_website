function filterSelection(tag) {
  const cards = document.querySelectorAll(".card");
  const selectedTag = tag === "all" ? "" : tag;

  cards.forEach((card) => {
    const matches = selectedTag === "" || card.classList.contains(selectedTag);
    card.hidden = !matches;
  });

  document.querySelectorAll(".button-filter").forEach((button) => {
    const isSelected = button.dataset.filter === tag;
    button.setAttribute("aria-pressed", String(isSelected));
  });
}

document.querySelectorAll(".button-filter").forEach((button) => {
  button.addEventListener("click", () => filterSelection(button.dataset.filter));
});

document.querySelectorAll(".access").forEach((label) => {
  if (label.textContent.trim().toLowerCase() === "private") {
    label.style.backgroundColor = "red";
    label.style.color = "white";
  }
});
