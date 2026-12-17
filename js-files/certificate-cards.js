import {
  applyCertificateFilter,
  initializeCertificateFilters,
} from "./certificate-filters.js";

export function updateCertificateCounts(grid) {
  const imageCount = grid.querySelectorAll('[data-card-type="image"]').length;
  const pdfCount = grid.querySelectorAll('[data-card-type="pdf"]').length;
  const totalCount = imageCount + pdfCount;

  document.getElementById("records-count").textContent =
    `${totalCount} Records`;
  document.getElementById("all-count").textContent = String(totalCount);
  document.getElementById("original-records-count").textContent =
    String(imageCount);
  document.getElementById("pdf-records-count").textContent = String(pdfCount);
}

async function loadAndRenderCertificateCards() {
  const grid = document.getElementById("certificates-grid");
  if (!grid) return;
  initializeCertificateFilters(grid);

  try {
    const response = await fetch(
      "json-files/cards-that-have-image-for-background.json",
    );
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const { cards, actions } = await response.json();
    const template = document.getElementById("certificate-card-template");
    if (
      !Array.isArray(cards) ||
      !actions ||
      !(template instanceof HTMLTemplateElement)
    ) {
      throw new Error("Certificate data or card template is invalid.");
    }

    grid
      .querySelectorAll('[data-card-type="image"]')
      .forEach((card) => card.remove());
    cards.forEach((item) => {
      const card = template.content.firstElementChild.cloneNode(true);
      card.dataset.cardType = "image";

      Object.entries({
        category: item.category,
        title: item.title,
        badge: item.badge,
        institution: item.institution,
        date: item.date,
        credential: item.credential,
      }).forEach(([field, value]) => {
        card.querySelector(`[data-${field}]`).textContent = value;
      });

      Object.entries({
        "card-background": item.cardBackground,
        "category-icon": item.categoryIcon,
        "badge-icon": item.badgeIcon,
        "date-icon": item.dateIcon,
        "credential-icon": item.credentialIcon,
        "view-icon": actions.viewIcon,
        "download-icon": actions.downloadIcon,
      }).forEach(([field, src]) => {
        card.querySelector(`[data-${field}]`).src = src;
      });

      card.querySelector("[data-card-background]").alt = item.imageAlt;
      card.querySelector("[data-view-link]").href = item.document;
      card.querySelector("[data-download-link]").href = item.document;
      card.querySelector("[data-view-label]").textContent = actions.viewLabel;
      card.querySelector("[data-download-label]").textContent =
        actions.downloadLabel;
      const firstPdfCard = grid.querySelector('[data-card-type="pdf"]');
      grid.insertBefore(card, firstPdfCard);
    });

    applyCertificateFilter(grid, grid.dataset.activeFilter || "all");
    updateCertificateCounts(grid);
  } catch (error) {
    console.error("Failed to load certificate cards:", error);
    const errorMessage = document.createElement("p");
    errorMessage.className = "text-sm text-red-700";
    errorMessage.setAttribute("role", "alert");
    errorMessage.textContent = "Image certificates could not be loaded.";
    grid.appendChild(errorMessage);
    updateCertificateCounts(grid);
  }
}

document.addEventListener("DOMContentLoaded", loadAndRenderCertificateCards);
