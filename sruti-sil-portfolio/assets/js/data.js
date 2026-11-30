/* =========================================================
   Sruti Sil — Portfolio
   Shared data layer (localStorage-backed, front-end only)
   ========================================================= */

const STORE_KEYS = {
  projects: "ss_projects",
  achievements: "ss_achievements",
  messages: "ss_messages",
  auth: "ss_admin_auth"
};

const DEFAULT_PROJECTS = [
  {
    id: "p1",
    title: "Variant Calling Pipeline",
    description: "An automated NGS variant-calling pipeline built with Snakemake, cutting manual analysis time by 60%.",
    tech: ["Python", "Snakemake", "GATK"],
    status: "Published",
    image: "assets/images/projects/project-crispr.png",
    link: "#"
  },
  {
    id: "p2",
    title: "Protein Structure Visualizer",
    description: "A web app to render and compare 3D protein structures from PDB files for quick lab review.",
    tech: ["React", "Three.js", "Flask"],
    status: "Published",
    image: "assets/images/projects/project-protein.png",
    link: "#"
  },
  {
    id: "p3",
    title: "Gene Expression Dashboard",
    description: "An interactive dashboard for exploring RNA-seq expression data across sample cohorts.",
    tech: ["Python", "Plotly", "Pandas"],
    status: "Published",
    image: "assets/images/projects/project-expression.jpg",
    link: "#"
  },
  {
    id: "p4",
    title: "CRISPR Guide Designer",
    description: "A tool that scores and ranks candidate CRISPR guide RNAs for a given target sequence.",
    tech: ["Python", "BioPython", "SQL"],
    status: "Draft",
    image: "assets/images/projects/project-crispr.png",
    link: "#"
  },
  {
    id: "p5",
    title: "Sequence Alignment API",
    description: "A lightweight REST API wrapping BLAST for fast pairwise and multiple sequence alignment.",
    tech: ["Node.js", "Express", "MongoDB"],
    status: "Published",
    image: "assets/images/projects/project-alignment.jpg",
    link: "#"
  },
  {
    id: "p6",
    title: "Patient Genomics Portal",
    description: "A clinician-facing portal summarizing genomic test results in plain, readable language.",
    tech: ["React", "Node.js", "PostgreSQL"],
    status: "Draft",
    image: "assets/images/projects/project-portal.png",
    link: "#"
  }
];

const DEFAULT_ACHIEVEMENTS = [
  {
    id: "a1",
    title: "Best Bioinformatics Project",
    org: "National Genomics Hackathon",
    year: "2024",
    description: "Awarded for building a rapid variant-annotation tool during a 36-hour hackathon."
  },
  {
    id: "a2",
    title: "Published Research Paper",
    org: "Journal of Computational Biology",
    year: "2023",
    description: "Co-authored a paper on machine-learning approaches to gene expression clustering."
  },
  {
    id: "a3",
    title: "Bioinformatics Certification",
    org: "Coursera — Johns Hopkins University",
    year: "2022",
    description: "Completed the Genomic Data Science specialization with distinction."
  },
  {
    id: "a4",
    title: "Dean's List Honoree",
    org: "University Name",
    year: "2021",
    description: "Recognized for academic excellence in Biotechnology Engineering."
  }
];

const DEFAULT_MESSAGES = [
  {
    id: "m1",
    name: "Ananya Roy",
    email: "ananya.roy@example.com",
    message: "Loved your genomics dashboard project — could we discuss a collaboration?",
    date: "2026-08-10"
  },
  {
    id: "m2",
    name: "Rahul Mehta",
    email: "rahul.mehta@example.com",
    message: "I'd like to work with you on a sequence alignment tool for our lab.",
    date: "2026-08-09"
  },
  {
    id: "m3",
    name: "Dr. Kavita Nair",
    email: "kavita.nair@example.com",
    message: "Great portfolio! Reaching out about a research assistant opening.",
    date: "2026-08-05"
  }
];

function seedIfEmpty(key, defaults) {
  if (!localStorage.getItem(key)) {
    localStorage.setItem(key, JSON.stringify(defaults));
  }
}

function migrateProjectImagePath(image) {
  return typeof image === "string" && image.startsWith("images/")
    ? `assets/${image}`
    : image;
}

function initStore() {
  seedIfEmpty(STORE_KEYS.projects, DEFAULT_PROJECTS);

  const savedProjects = JSON.parse(localStorage.getItem(STORE_KEYS.projects) || "[]");
  if (savedProjects.length) {
    const updatedProjects = savedProjects.map(project => {
      const defaultProject = DEFAULT_PROJECTS.find(item => item.id === project.id);
      return defaultProject
        ? { ...project, image: migrateProjectImagePath(project.image) || defaultProject.image }
        : { ...project, image: migrateProjectImagePath(project.image) };
    });
    localStorage.setItem(STORE_KEYS.projects, JSON.stringify(updatedProjects));
  }

  seedIfEmpty(STORE_KEYS.achievements, DEFAULT_ACHIEVEMENTS);
  seedIfEmpty(STORE_KEYS.messages, DEFAULT_MESSAGES);
}
initStore();

const DataStore = {
  getProjects() { return JSON.parse(localStorage.getItem(STORE_KEYS.projects) || "[]"); },
  saveProjects(list) { localStorage.setItem(STORE_KEYS.projects, JSON.stringify(list)); },

  getAchievements() { return JSON.parse(localStorage.getItem(STORE_KEYS.achievements) || "[]"); },
  saveAchievements(list) { localStorage.setItem(STORE_KEYS.achievements, JSON.stringify(list)); },

  getMessages() { return JSON.parse(localStorage.getItem(STORE_KEYS.messages) || "[]"); },
  saveMessages(list) { localStorage.setItem(STORE_KEYS.messages, JSON.stringify(list)); },

  addMessage(msg) {
    const list = this.getMessages();
    list.unshift({ id: "m" + Date.now(), ...msg, date: new Date().toISOString().slice(0, 10) });
    this.saveMessages(list);
  },

  isLoggedIn() { return sessionStorage.getItem(STORE_KEYS.auth) === "true"; },
  login() { sessionStorage.setItem(STORE_KEYS.auth, "true"); },
  logout() { sessionStorage.removeItem(STORE_KEYS.auth); }
};

function uid(prefix) { return prefix + Date.now() + Math.floor(Math.random() * 1000); }

function showToast(message, icon = "bi-check-circle") {
  let toast = document.querySelector(".toast-pink");
  if (!toast) {
    toast = document.createElement("div");
    toast.className = "toast-pink";
    document.body.appendChild(toast);
  }
  toast.innerHTML = `<i class="bi ${icon}"></i><span></span>`;
  toast.querySelector("span").textContent = message;
  requestAnimationFrame(() => toast.classList.add("show"));
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => toast.classList.remove("show"), 2600);
}
