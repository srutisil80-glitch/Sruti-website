/* =========================================================
   Sruti Sil — Portfolio — page-specific interactivity
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {

  /* ---------- Home page project preview (first 3) ---------- */
  const homeGrid = document.getElementById("homeProjectsPreview");
  if (homeGrid) {
    const projects = DataStore.getProjects().slice(0, 3);
    homeGrid.innerHTML = projects.map(renderProjectCard).join("");
  }

  /* ---------- Projects page ---------- */
  const projectsGrid = document.getElementById("projectsGrid");
  if (projectsGrid) {
    const projects = DataStore.getProjects();
    projectsGrid.innerHTML = projects.map(renderProjectCard).join("");
  }

  /* ---------- Achievements page ---------- */
  const achieveList = document.getElementById("achievementsList");
  if (achieveList) {
    const items = DataStore.getAchievements()
      .slice()
      .sort((a, b) => b.year.localeCompare(a.year));
    achieveList.innerHTML = items.map(renderAchievementItem).join("");
  }

  /* ---------- Contact form ---------- */
  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("cf-name").value.trim();
      const email = document.getElementById("cf-email").value.trim();
      const subject = document.getElementById("cf-subject").value.trim();
      const message = document.getElementById("cf-message").value.trim();
      if (!name || !email || !message) {
        showToast("Please fill in all required fields", "bi-exclamation-circle");
        return;
      }
      DataStore.addMessage({ name, email, message: subject ? `[${subject}] ${message}` : message });
      showToast("Message sent — thank you!", "bi-check-circle");
      contactForm.reset();
    });
  }

  /* ---------- Resume download ---------- */
  const resumeBtn = document.getElementById("downloadResumeBtn");
  if (resumeBtn) {
    resumeBtn.addEventListener("click", () => {
      showToast("Resume downloaded", "bi-file-earmark-arrow-down");
    });
  }

});

function renderProjectCard(p) {
  const image = p.image
    ? `<img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.title)}" class="project-thumb-image">`
    : '<i class="bi bi-image"></i>';
  return `
  <div class="col-md-6 col-lg-4">
    <div class="project-card">
      <div class="project-thumb">${image}</div>
      <div class="project-body">
        <h5>${escapeHtml(p.title)}</h5>
        <p>${escapeHtml(p.description)}</p>
        <div class="tech-tags">
          ${p.tech.map(t => `<span>${escapeHtml(t)}</span>`).join("")}
        </div>
        <a href="${p.link || '#'}" class="project-link">View Project <i class="bi bi-arrow-up-right"></i></a>
      </div>
    </div>
  </div>`;
}

function renderAchievementItem(a) {
  return `
  <div class="achieve-item">
    <span class="achieve-dot"></span>
    <div class="achieve-year">${escapeHtml(a.year)}</div>
    <div class="card-soft achieve-card">
      <h5><span>${escapeHtml(a.title)}</span> <i class="bi bi-award-fill badge-icon"></i></h5>
      <div class="org">${escapeHtml(a.org)}</div>
      <p>${escapeHtml(a.description)}</p>
    </div>
  </div>`;
}

function escapeHtml(str) {
  const div = document.createElement("div");
  div.textContent = str ?? "";
  return div.innerHTML;
}
