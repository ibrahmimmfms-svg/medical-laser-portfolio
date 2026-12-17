/**
 * Fetches education and diploma records from JSON and renders cards into #education-list.
 * @async
 * @returns {Promise<void>}
 */
export async function loadAndRenderEducation() {
  // Guard: exit early if the education container is missing
  const container = document.getElementById("education-list");
  if (!container) return;

  try {
    // Load education entries from external JSON file
    const response = await fetch("json-files/education.json");
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const educationData = await response.json();

    // Remove placeholder markup prior to rendering live items
    container.innerHTML = "";

    educationData.forEach((item) => {
      const article = document.createElement("article");
      article.className =
        "education-card p-4 sm:p-5 shadow-md rounded-lg bg-white flex flex-col gap-1.5 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg";

      article.innerHTML = `
        <div class="flex justify-between items-center gap-2 flex-wrap">
          <span class="education-type font-['Inter'] text-[11px] font-semibold leading-4 tracking-[0.55px] text-[#006C4A]"></span>
          <span class="education-badge bg-[#E8EFEF] px-2.5 py-0.5 rounded-full font-['Inter'] text-[11px] font-semibold leading-4 tracking-[0.55px] text-[#006C4A]"></span>
        </div>
        <h3 class="education-institution font-sans font-semibold text-base sm:text-lg leading-7"></h3>
        <p class="education-degree font-['Inter'] font-semibold text-xs sm:text-[13px] leading-5 text-[#004AC6]"></p>
        <p class="education-description font-['Inter'] font-medium text-xs sm:text-[13px] leading-5 tracking-[0.06px] text-[#434655]"></p>
      `;

      // Safely assign text values to each card element
      article.querySelector(".education-type").textContent = item.type;
      article.querySelector(".education-badge").textContent = item.badge;
      article.querySelector(".education-institution").textContent =
        item.institution;
      article.querySelector(".education-degree").textContent = item.degree;
      article.querySelector(".education-description").textContent =
        item.description;

      container.appendChild(article);
    });
  } catch (error) {
    console.error("Failed to load education:", error);
  }
}