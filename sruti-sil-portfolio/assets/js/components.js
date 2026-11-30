/* =========================================================
   Sruti Sil — Portfolio
   Shared navbar / footer / admin-shell components
   ========================================================= */

const CLIENT_NAV = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#achievements", label: "Achievements" },
  { href: "#resume", label: "CV" },
  { href: "#contact", label: "Contact" }
];

const ADMIN_NAV = [
  { href: "admin-dashboard.html", label: "Dashboard", icon: "bi-grid-1x2" },
  { href: "admin-projects.html", label: "Projects", icon: "bi-kanban" },
  { href: "admin-achievements.html", label: "Achievements", icon: "bi-trophy" },
  { href: "admin-messages.html", label: "Messages", icon: "bi-envelope" }
];

function currentPage() {
  const p = window.location.pathname.split("/").pop();
  return p === "" ? "index.html" : p;
}

function renderClientHeader() {
  const el = document.getElementById("site-header");
  if (!el) return;
  el.innerHTML = `
  <header class="site-header">
    <nav class="navbar navbar-expand-lg page-wrap">
      <a class="brand" href="#home">
        <span class="brand-mark">SS</span>
        Sruti Sil
      </a>
      <button class="navbar-toggler border-0" type="button" data-bs-toggle="collapse" data-bs-target="#mainNav">
        <i class="bi bi-list fs-2" style="color:var(--pink-deep)"></i>
      </button>
      <div class="collapse navbar-collapse justify-content-end" id="mainNav">
        <ul class="navbar-nav gap-1">
          ${CLIENT_NAV.map(item => `
            <li class="nav-item">
              <a class="nav-link" href="${item.href}">${item.label}</a>
            </li>`).join("")}
        </ul>
        <a href="admin/admin-login.html" class="btn-outline-pink btn-sm ms-lg-3 admin-login-link"><i class="bi bi-shield-lock me-1"></i> Admin Login</a>
      </div>
    </nav>
  </header>`;

  const navLinks = [...el.querySelectorAll('.navbar-nav .nav-link')];
  const sections = navLinks
    .map(link => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);
  const setActive = id => navLinks.forEach(link => link.classList.toggle('active', link.getAttribute('href') === `#${id}`));
  setActive(window.location.hash.slice(1) || 'home');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      const visible = entries.filter(entry => entry.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
      if (visible[0]) setActive(visible[0].target.id);
    }, { rootMargin: '-80px 0px -55% 0px', threshold: 0 });
    sections.forEach(section => observer.observe(section));
  }
  navLinks.forEach(link => link.addEventListener('click', event => {
    const target = document.querySelector(link.getAttribute('href'));
    if (!target) return;
    event.preventDefault();
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    history.pushState(null, '', link.getAttribute('href'));
    const collapse = document.getElementById('mainNav');
    if (collapse.classList.contains('show') && window.bootstrap) bootstrap.Collapse.getOrCreateInstance(collapse).hide();
  }));
}

function renderClientFooter() {
  const el = document.getElementById("site-footer");
  if (!el) return;
  el.innerHTML = `
  <footer class="site-footer">
    <div class="page-wrap d-flex flex-wrap justify-content-between align-items-center gap-3">
      <div class="d-flex gap-2">
        <a href="#" class="social-icon"><i class="bi bi-linkedin"></i></a>
        <a href="#" class="social-icon"><i class="bi bi-github"></i></a>
        <a href="#" class="social-icon"><i class="bi bi-twitter-x"></i></a>
        <a href="#" class="social-icon"><i class="bi bi-envelope"></i></a>
      </div>
      <p class="footer-copy mb-0">&copy; 2026 Sruti Sil. All rights reserved.</p>
    </div>
  </footer>`;
}

function renderAdminShell(activeHref) {
  const shell = document.getElementById("admin-shell");
  if (!shell) return;
  shell.innerHTML = `
  <div class="admin-sidebar" id="adminSidebar">
    <div class="admin-brand">
      <span class="brand-mark">SS</span>
      <span>Sruti Sil</span>
    </div>
    <ul class="admin-nav">
      ${ADMIN_NAV.map(item => `
        <li>
          <a href="${item.href}" class="${activeHref === item.href ? "active" : ""}">
            <i class="bi ${item.icon}"></i> ${item.label}
          </a>
        </li>`).join("")}
    </ul>
    <div class="admin-nav-bottom">
      <a href="#" id="profileLink"><i class="bi bi-person-circle"></i> Profile</a>
      <a href="#" id="logoutLink"><i class="bi bi-box-arrow-right"></i> Logout</a>
    </div>
  </div>
  <div class="admin-main">
    <div class="admin-topbar">
      <button class="sidebar-toggle" id="sidebarToggle"><i class="bi bi-list"></i></button>
      <div class="ms-auto d-flex align-items-center gap-2">
        <span class="admin-name">Sruti Sil</span>
        <div class="admin-avatar"><i class="bi bi-person-fill"></i></div>
      </div>
    </div>
    <div class="admin-content" id="adminContent"></div>
  </div>`;

  document.getElementById("sidebarToggle").addEventListener("click", () => {
    document.getElementById("adminSidebar").classList.toggle("open");
  });
  document.getElementById("logoutLink").addEventListener("click", (e) => {
    e.preventDefault();
    DataStore.logout();
    window.location.href = "admin-login.html";
  });
  document.getElementById("profileLink").addEventListener("click", (e) => e.preventDefault());
}

function guardAdminPage() {
  if (!DataStore.isLoggedIn()) {
    window.location.href = "admin-login.html";
  }
}

document.addEventListener("DOMContentLoaded", () => {
  renderClientHeader();
  renderClientFooter();
});
