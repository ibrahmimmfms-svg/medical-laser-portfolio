import { updateCertificateCounts } from "./certificate-cards.js";
import { applyCertificateFilter } from "./certificate-filters.js";

async function loadAndRenderPdfCards() {
  const grid = document.getElementById("certificates-grid");
  if (!grid) return;

  try {
    const response = await fetch(
      "json-files/cards-that-dont-have-image-for-background.json",
    );
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const { cards, actions } = await response.json();
    const template = document.getElementById(
      "pdf-certificate-card-template",
    );
    if (
      !Array.isArray(cards) ||
      !actions ||
      !(template instanceof HTMLTemplateElement)
    ) {
      throw new Error("PDF certificate data or card template is invalid.");
    }

    grid
      .querySelectorAll('[data-card-type="pdf"]')
      .forEach((card) => card.remove());
    cards.forEach((item) => {
      const card = template.content.firstElementChild.cloneNode(true);
      card.dataset.cardType = "pdf";

      Object.entries({
        category: item.category,
        title: item.title,
        subtitle: item.subtitle,
        qualification: item.qualification,
        badge: item.badge,
        institution: item.institution,
        "detail-left": item.detailLeft,
        "detail-right": item.detailRight,
      }).forEach(([field, value]) => {
        card.querySelector(`[data-${field}]`).textContent = value;
      });

      Object.entries({
        "card-icon": item.cardIcon,
        "category-icon": item.categoryIcon,
        "badge-icon": item.badgeIcon,
        "detail-left-icon": item.detailLeftIcon,
        "detail-right-icon": item.detailRightIcon,
        "view-icon": actions.viewIcon,
        "download-icon": actions.downloadIcon,
        "quick-view-icon": actions.quickViewIcon,
      }).forEach(([field, src]) => {
        card.querySelector(`[data-${field}]`).src = src;
      });

      const badgeContainer = card.querySelector("[data-badge-container]");
      badgeContainer.classList.add(
        item.badgeTone === "blue" ? "bg-[#DCE3FF]" : "bg-[#82F5C1]",
      );
      card.querySelector("[data-view-link]").href = item.document;
      card.querySelector("[data-download-link]").href = item.document;
      const quickViewLink = card.querySelector("[data-quick-view-link]");
      quickViewLink.href = item.document;
      quickViewLink.hidden = !item.showQuickView;
      card.querySelector("[data-view-label]").textContent = actions.viewLabel;
      card.querySelector("[data-download-label]").textContent =
        actions.downloadLabel;
      grid.appendChild(card);
    });

    applyCertificateFilter(grid, grid.dataset.activeFilter || "all");
    updateCertificateCounts(grid);
  } catch (error) {
    console.error("Failed to load PDF certificate cards:", error);
    const errorMessage = document.createElement("p");
    errorMessage.className = "text-sm text-red-700";
    errorMessage.setAttribute("role", "alert");
    errorMessage.textContent = "PDF certificates could not be loaded.";
    grid.appendChild(errorMessage);
    updateCertificateCounts(grid);
  }
}

document.addEventListener("DOMContentLoaded", loadAndRenderPdfCards);
