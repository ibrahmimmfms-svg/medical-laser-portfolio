export function applyCertificateFilter(grid, filter) {
  const validFilters = ["all", "original", "pdf"];
  const activeFilter = validFilters.includes(filter) ? filter : "all";
  const activeCardType =
    activeFilter === "original" ? "image" : activeFilter;

  grid.dataset.activeFilter = activeFilter;
  grid.querySelectorAll("[data-card-type]").forEach((card) => {
    card.hidden =
      activeCardType !== "all" && card.dataset.cardType !== activeCardType;
  });

  document.querySelectorAll("#filter-tabs [data-filter]").forEach((button) => {
    button.setAttribute(
      "aria-pressed",
      String(button.dataset.filter === activeFilter),
    );
  });
}

export function initializeCertificateFilters(grid) {
  const filterTabs = document.getElementById("filter-tabs");
  if (!filterTabs || filterTabs.dataset.initialized === "true") return;

  filterTabs.dataset.initialized = "true";
  filterTabs.addEventListener("click", (event) => {
    if (!(event.target instanceof Element)) return;
    const button = event.target.closest("button[data-filter]");
    if (!(button instanceof HTMLButtonElement)) return;
    applyCertificateFilter(grid, button.dataset.filter);
  });

  applyCertificateFilter(grid, grid.dataset.activeFilter || "all");
}
