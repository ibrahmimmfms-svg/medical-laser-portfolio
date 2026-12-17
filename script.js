// Entry point that coordinates dynamic data rendering across portfolio sections
import { loadAndRenderMilestones } from "./js-files/milestones.js";
import { loadAndRenderEducation } from "./js-files/education.js";
import { loadAndRenderCompetencies } from "./js-files/competencies.js";

// Wait until the initial HTML document is parsed before querying DOM containers
document.addEventListener("DOMContentLoaded", () => {
  loadAndRenderMilestones();
  loadAndRenderEducation();
  loadAndRenderCompetencies();
});