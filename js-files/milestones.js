/**
 * Fetches career milestone records from JSON and renders cards into #milestones-list.
 * @async
 * @returns {Promise<void>}
 */
export async function loadAndRenderMilestones() {
  // Guard: skip if the target container is not present on the current page
  const container = document.getElementById("milestones-list");
  if (!container) return;

  try {
    // Request career milestones JSON data and verify HTTP status
    const response = await fetch("json-files/milestones.json");
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const milestonesData = await response.json();

    // Clear static placeholder content before inserting dynamic cards
    container.innerHTML = "";

    milestonesData.forEach((item) => {
      // Build card wrapper and inner structure
      const article = document.createElement("article");
      article.className =
        "milestone-card shadow-md rounded-lg p-4 sm:p-5 bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-lg";

      article.innerHTML = `
        <div class="flex justify-between items-start gap-2 mb-2">
          <div>
            <h3 class="milestone-company font-sans font-semibold text-base sm:text-lg leading-7"></h3>
            <span class="milestone-role font-['Inter'] font-semibold text-xs sm:text-[13px] leading-5 tracking-[0.13px] text-[#004AC6]"></span>
          </div>
          <span class="milestone-badge font-['Inter'] text-[11px] tracking-[0.44px] font-semibold leading-4 text-[#131B2E] bg-[#E2E7FF] px-2.5 py-1 rounded-full shrink-0"></span>
        </div>
        <p class="milestone-description font-['Inter'] text-xs sm:text-[13px] leading-5 tracking-[0.06px] font-medium text-[#434655]"></p>
      `;

      // Populate text fields using textContent to avoid HTML injection / XSS
      article.querySelector(".milestone-company").textContent = item.company;
      article.querySelector(".milestone-role").textContent = item.role;
      article.querySelector(".milestone-badge").textContent = item.badge;
      article.querySelector(".milestone-description").textContent =
        item.description;

      container.appendChild(article);
    });
  } catch (error) {
    console.error("Failed to load milestones:", error);
  }
}