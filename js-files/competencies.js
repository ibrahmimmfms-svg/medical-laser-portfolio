/**
 * Fetches technical competency items from JSON and renders cards into #competencies-list.
 * @async
 * @returns {Promise<void>}
 */
export async function loadAndRenderCompetencies() {
  // Guard: ensure the target container exists before fetching data
  const container = document.getElementById("competencies-list");
  if (!container) return;

  try {
    // Fetch competency data and validate HTTP response
    const response = await fetch("json-files/competencies.json");
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const competenciesData = await response.json();

    // Reset container before appending fetched competency cards
    container.innerHTML = "";

    competenciesData.forEach((item) => {
      const article = document.createElement("article");
      article.className =
        "competency-card shadow-md rounded-lg p-4 sm:p-5 bg-white flex flex-col gap-1.5 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg";

      article.innerHTML = `
        <div class="flex gap-2 items-center">
          <img
            class="competency-icon w-5 h-5 shrink-0"
            src="Images/competency-laser.svg"
            alt=""
          />
          <h3 class="competency-title font-['Inter'] font-semibold text-xs sm:text-[13px] text-[#004AC6] leading-5 tracking-[0.65px]"></h3>
        </div>
        <p class="competency-description font-['Inter'] font-medium text-xs sm:text-[13px] leading-5 tracking-[0.06px] text-[#434655]"></p>
      `;

      // Update icon source and alt text when provided in JSON
      const iconEl = article.querySelector(".competency-icon");
      if (item.icon) {
        iconEl.src = item.icon;
        iconEl.alt = item.title || "";
      }

      // Populate title and description safely via textContent
      article.querySelector(".competency-title").textContent = item.title;
      article.querySelector(".competency-description").textContent =
        item.description;

      container.appendChild(article);
    });
  } catch (error) {
    console.error("Failed to load competencies:", error);
  }
}