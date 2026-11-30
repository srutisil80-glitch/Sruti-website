

document.addEventListener("DOMContentLoaded", () => {

  /* ================= PROJECTS ================= */
  const projectsTableBody = document.getElementById("projectsTableBody");
  if (projectsTableBody) {
    let editingId = null;

    function renderProjectsTable() {
      const list = DataStore.getProjects();
      projectsTableBody.innerHTML = list.map(p => `
        <tr>
          <td><strong>${esc(p.title)}</strong></td>
          <td>${p.tech.map(t => `<span class="status-pill" style="background:var(--pink-bg);color:var(--pink-deep);margin-right:4px;">${esc(t)}</span>`).join("")}</td>
          <td><span class="status-pill ${p.status.toLowerCase()}">${esc(p.status)}</span></td>
          <td>
            <button class="icon-btn" title="Edit" data-edit="${p.id}"><i class="bi bi-pencil"></i></button>
            <button class="icon-btn" title="View" data-view="${p.id}"><i class="bi bi-eye"></i></button>
            <button class="icon-btn danger" title="Delete" data-del="${p.id}"><i class="bi bi-trash"></i></button>
          </td>
        </tr>`).join("") || emptyRow(4, "No projects yet — click \u201cAdd New Project\u201d to create one.");
      document.getElementById("projCount") && (document.getElementById("projCount").textContent = list.length);
    }

    const projModalEl = document.getElementById("projectModal");
    const projModal = new bootstrap.Modal(projModalEl);

    document.getElementById("addProjectBtn").addEventListener("click", () => {
      editingId = null;
      document.getElementById("projectModalTitle").textContent = "Add New Project";
      document.getElementById("projectForm").reset();
      projModal.show();
    });

    projectsTableBody.addEventListener("click", (e) => {
      const editBtn = e.target.closest("[data-edit]");
      const viewBtn = e.target.closest("[data-view]");
      const delBtn = e.target.closest("[data-del]");
      if (editBtn) {
        const p = DataStore.getProjects().find(x => x.id === editBtn.dataset.edit);
        editingId = p.id;
        document.getElementById("projectModalTitle").textContent = "Edit Project";
        document.getElementById("pf-title").value = p.title;
        document.getElementById("pf-desc").value = p.description;
        document.getElementById("pf-tech").value = p.tech.join(", ");
        document.getElementById("pf-status").value = p.status;
        document.getElementById("pf-link").value = p.link || "";
        projModal.show();
      }
      if (viewBtn) {
        const p = DataStore.getProjects().find(x => x.id === viewBtn.dataset.view);
        alert(`${p.title}\n\n${p.description}\n\nTech: ${p.tech.join(", ")}\nStatus: ${p.status}`);
      }
      if (delBtn) {
        if (confirm("Delete this project? This can't be undone.")) {
          const list = DataStore.getProjects().filter(x => x.id !== delBtn.dataset.del);
          DataStore.saveProjects(list);
          renderProjectsTable();
          showToast("Project deleted", "bi-trash");
        }
      }
    });

    document.getElementById("projectForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const title = document.getElementById("pf-title").value.trim();
      const description = document.getElementById("pf-desc").value.trim();
      const tech = document.getElementById("pf-tech").value.split(",").map(t => t.trim()).filter(Boolean);
      const status = document.getElementById("pf-status").value;
      const link = document.getElementById("pf-link").value.trim();
      if (!title) return;

      let list = DataStore.getProjects();
      if (editingId) {
        list = list.map(p => p.id === editingId ? { ...p, title, description, tech, status, link } : p);
        showToast("Project updated", "bi-check-circle");
      } else {
        list.push({ id: uid("p"), title, description, tech, status, link });
        showToast("Project added", "bi-check-circle");
      }
      DataStore.saveProjects(list);
      renderProjectsTable();
      projModal.hide();
    });

    renderProjectsTable();
  }

  /* ================= ACHIEVEMENTS ================= */
  const achieveTableBody = document.getElementById("achieveTableBody");
  if (achieveTableBody) {
    let editingId = null;

    function renderAchieveTable() {
      const list = DataStore.getAchievements().slice().sort((a,b)=>b.year.localeCompare(a.year));
      achieveTableBody.innerHTML = list.map(a => `
        <tr>
          <td><strong>${esc(a.title)}</strong></td>
          <td>${esc(a.org)}</td>
          <td>${esc(a.year)}</td>
          <td>
            <button class="icon-btn" title="Edit" data-edit="${a.id}"><i class="bi bi-pencil"></i></button>
            <button class="icon-btn" title="View" data-view="${a.id}"><i class="bi bi-eye"></i></button>
            <button class="icon-btn danger" title="Delete" data-del="${a.id}"><i class="bi bi-trash"></i></button>
          </td>
        </tr>`).join("") || emptyRow(4, "No achievements yet — click \u201cAdd New Achievement\u201d to create one.");
    }

    const achModalEl = document.getElementById("achieveModal");
    const achModal = new bootstrap.Modal(achModalEl);

    document.getElementById("addAchieveBtn").addEventListener("click", () => {
      editingId = null;
      document.getElementById("achieveModalTitle").textContent = "Add New Achievement";
      document.getElementById("achieveForm").reset();
      achModal.show();
    });

    achieveTableBody.addEventListener("click", (e) => {
      const editBtn = e.target.closest("[data-edit]");
      const viewBtn = e.target.closest("[data-view]");
      const delBtn = e.target.closest("[data-del]");
      if (editBtn) {
        const a = DataStore.getAchievements().find(x => x.id === editBtn.dataset.edit);
        editingId = a.id;
        document.getElementById("achieveModalTitle").textContent = "Edit Achievement";
        document.getElementById("af-title").value = a.title;
        document.getElementById("af-org").value = a.org;
        document.getElementById("af-year").value = a.year;
        document.getElementById("af-desc").value = a.description;
        achModal.show();
      }
      if (viewBtn) {
        const a = DataStore.getAchievements().find(x => x.id === viewBtn.dataset.view);
        alert(`${a.title}\n${a.org} — ${a.year}\n\n${a.description}`);
      }
      if (delBtn) {
        if (confirm("Delete this achievement?")) {
          const list = DataStore.getAchievements().filter(x => x.id !== delBtn.dataset.del);
          DataStore.saveAchievements(list);
          renderAchieveTable();
          showToast("Achievement deleted", "bi-trash");
        }
      }
    });

    document.getElementById("achieveForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const title = document.getElementById("af-title").value.trim();
      const org = document.getElementById("af-org").value.trim();
      const year = document.getElementById("af-year").value.trim();
      const description = document.getElementById("af-desc").value.trim();
      if (!title || !year) return;

      let list = DataStore.getAchievements();
      if (editingId) {
        list = list.map(a => a.id === editingId ? { ...a, title, org, year, description } : a);
        showToast("Achievement updated", "bi-check-circle");
      } else {
        list.push({ id: uid("a"), title, org, year, description });
        showToast("Achievement added", "bi-check-circle");
      }
      DataStore.saveAchievements(list);
      renderAchieveTable();
      achModal.hide();
    });

    renderAchieveTable();
  }

  /* ================= MESSAGES ================= */
  const msgTableBody = document.getElementById("msgTableBody");
  if (msgTableBody) {

    function renderMsgTable() {
      const list = DataStore.getMessages();
      msgTableBody.innerHTML = list.map((m, i) => `
        <tr class="msg-row ${i === 0 ? "unread" : ""}">
          <td><input type="checkbox" class="msg-check" value="${m.id}"></td>
          <td>${esc(m.name)}</td>
          <td>${esc(m.email)}</td>
          <td class="msg-preview">${esc(m.message).slice(0, 48)}${m.message.length > 48 ? "…" : ""}</td>
          <td>${esc(m.date)}</td>
          <td>
            <button class="icon-btn" title="View" data-view="${m.id}"><i class="bi bi-eye"></i></button>
            <button class="icon-btn danger" title="Delete" data-del="${m.id}"><i class="bi bi-trash"></i></button>
          </td>
        </tr>`).join("") || emptyRow(6, "No messages yet.");
    }

    msgTableBody.addEventListener("click", (e) => {
      const viewBtn = e.target.closest("[data-view]");
      const delBtn = e.target.closest("[data-del]");
      if (viewBtn) {
        const m = DataStore.getMessages().find(x => x.id === viewBtn.dataset.view);
        alert(`From: ${m.name} <${m.email}>\nDate: ${m.date}\n\n${m.message}`);
      }
      if (delBtn) {
        if (confirm("Delete this message?")) {
          const list = DataStore.getMessages().filter(x => x.id !== delBtn.dataset.del);
          DataStore.saveMessages(list);
          renderMsgTable();
          showToast("Message deleted", "bi-trash");
        }
      }
    });

    document.getElementById("selectAllMsg").addEventListener("change", (e) => {
      document.querySelectorAll(".msg-check").forEach(cb => cb.checked = e.target.checked);
    });

    document.getElementById("deleteSelectedBtn").addEventListener("click", () => {
      const checked = Array.from(document.querySelectorAll(".msg-check:checked")).map(cb => cb.value);
      if (!checked.length) { showToast("No messages selected", "bi-exclamation-circle"); return; }
      if (confirm(`Delete ${checked.length} selected message(s)?`)) {
        const list = DataStore.getMessages().filter(m => !checked.includes(m.id));
        DataStore.saveMessages(list);
        renderMsgTable();
        document.getElementById("selectAllMsg").checked = false;
        showToast("Selected messages deleted", "bi-trash");
      }
    });

    renderMsgTable();
  }

});

function esc(str) {
  const div = document.createElement("div");
  div.textContent = str ?? "";
  return div.innerHTML;
}

function emptyRow(colspan, text) {
  return `<tr><td colspan="${colspan}" class="text-center text-secondary py-4">${text}</td></tr>`;
}
