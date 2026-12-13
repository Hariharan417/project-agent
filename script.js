const defaultData = {
  clients: [
    { id: 1, name: "Rohan Verma", company: "NovaCart Retail", email: "rohan@novacart.com", phone: "+91 9820112233", address: "Bengaluru, India" },
    { id: 2, name: "Sneha Kulkarni", company: "FinEdge Solutions", email: "sneha@finedge.io", phone: "+91 9811223344", address: "Pune, India" }
  ],
  projects: [
    { id: 1, name: "E-Commerce Website Redesign", description: "Complete UI/UX overhaul of client e-commerce platform", client_id: 1, status: "In Progress", budget: "$25,000", start_date: "2026-01-10", end_date: "2026-04-30", progress: 65 },
    { id: 2, name: "Mobile App Development", description: "Build cross-platform mobile banking app", client_id: 2, status: "Planning", budget: "$40,000", start_date: "2026-02-15", end_date: "2026-07-30", progress: 20 }
  ],
  tasks: [
    { id: 101, project_id: 1, title: "Homepage Layout & Wireframes", description: "Design responsive hero and product grid", assignee: "Sarah", priority: "High", status: "Completed", due_date: "2026-02-10", hours_spent: 12 },
    { id: 102, project_id: 1, title: "Payment Gateway Integration", description: "Integrate Razorpay & Stripe checkout flows", assignee: "Aarav", priority: "Critical", status: "In Progress", due_date: "2026-03-18", hours_spent: 18 },
    { id: 103, project_id: 2, title: "API Security Audit", description: "Perform OAuth2 penetration testing", assignee: "Devika", priority: "Medium", status: "To Do", due_date: "2026-03-28", hours_spent: 4 }
  ],
  milestones: [
    { id: 201, project_id: 1, title: "Phase 1 UI Sign-off", description: "Client approval on all Figma screens", due_date: "2026-02-20", status: "Completed" },
    { id: 202, project_id: 1, title: "Staging Deployment", description: "Deploy beta build to UAT environment", due_date: "2026-04-05", status: "Pending" }
  ],
  timelogs: [
    { id: 301, task_id: 102, user: "Aarav", hours: 6.5, date: "2026-03-01", description: "Configured webhook signature verification" },
    { id: 302, task_id: 101, user: "Sarah", hours: 8.0, date: "2026-02-08", description: "Completed mobile breakpoint components" }
  ],
  files: [
    { id: 401, project_id: 1, name: "NovaCart_Design_System.fig", type: "Design / Figma", size: "14.2 MB", upload_date: "2026-02-02", uploaded_by: "Sarah" },
    { id: 402, project_id: 2, name: "Mobile_Architecture_Spec.pdf", type: "PDF Specification", size: "3.1 MB", upload_date: "2026-02-18", uploaded_by: "Aarav" }
  ],
  team: [
    { id: 1, name: "Aarav", email: "aarav@projectpro.io", role: "Project Manager" },
    { id: 2, name: "Sarah", email: "sarah@projectpro.io", role: "Designer" },
    { id: 3, name: "Devika", email: "devika@projectpro.io", role: "QA" },
    { id: 4, name: "Kabir", email: "kabir@projectpro.io", role: "Developer" }
  ]
};

let store = JSON.parse(localStorage.getItem("projectProData")) || JSON.parse(JSON.stringify(defaultData));

function saveStore() {
  localStorage.setItem("projectProData", JSON.stringify(store));
  renderAll();
}

// --- AUTH ---
document.getElementById("login-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const user = document.getElementById("auth-user").value;
  const role = document.getElementById("auth-role").value;
  document.getElementById("logged-user-badge").innerHTML = `<i class="fa-solid fa-user-check"></i> ${user} (${role})`;
  document.getElementById("auth-screen").classList.add("hidden");
  document.getElementById("app-wrapper").classList.remove("hidden");
  renderAll();
});

document.getElementById("logout-btn").addEventListener("click", () => {
  document.getElementById("app-wrapper").classList.add("hidden");
  document.getElementById("auth-screen").classList.remove("hidden");
});

document.getElementById("reset-demo-btn").addEventListener("click", () => {
  if (confirm("Reset workspace data to default sample records?")) {
    store = JSON.parse(JSON.stringify(defaultData));
    saveStore();
  }
});

// --- NAVIGATION ---
document.querySelectorAll(".nav-item").forEach(link => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    document.querySelectorAll(".nav-item").forEach(el => el.classList.remove("active"));
    link.classList.add("active");
    document.querySelectorAll(".module-section").forEach(sec => sec.classList.remove("active"));
    document.getElementById(link.dataset.target).classList.add("active");
    document.getElementById("page-title").textContent = link.textContent.trim();
    document.getElementById("sidebar").classList.remove("open");
  });
});

document.getElementById("menu-toggle").addEventListener("click", () => document.getElementById("sidebar").classList.add("open"));
document.getElementById("close-sidebar").addEventListener("click", () => document.getElementById("sidebar").classList.remove("open"));

// --- HELPERS ---
const getClientName = (id) => (store.clients.find(c => c.id == id) || { company: "Internal" }).company;
const getProjectName = (id) => (store.projects.find(p => p.id == id) || { name: "General" }).name;
const getTaskTitle = (id) => (store.tasks.find(t => t.id == id) || { title: "Task" }).title;

function badge(text) {
  const map = {
    "Completed": "badge-green", "In Progress": "badge-blue", "Planning": "badge-yellow",
    "Pending": "badge-yellow", "On Hold": "badge-yellow", "To Do": "badge-blue",
    "Cancelled": "badge-red", "Critical": "badge-red", "High": "badge-yellow",
    "Medium": "badge-blue", "Low": "badge-green"
  };
  return `<span class="badge ${map[text] || "badge-blue"}">${text}</span>`;
}

// --- 1. DASHBOARD ---
function renderDashboard() {
  document.getElementById("kpi-projects").textContent = store.projects.length;
  document.getElementById("kpi-tasks").textContent = store.tasks.length;
  const totalHrs = store.timelogs.reduce((s, l) => s + Number(l.hours), 0);
  document.getElementById("kpi-hours").textContent = totalHrs + " hrs";
  document.getElementById("kpi-clients").textContent = store.clients.length;

  document.getElementById("dashboard-project-bars").innerHTML = store.projects.map(p => `
    <div style="margin-bottom:14px;">
      <div style="display:flex;justify-content:space-between;font-size:13px;">
        <strong>${p.name} (${p.budget})</strong><span>${p.progress}%</span>
      </div>
      <div class="progress-bar"><div class="progress-fill" style="width:${p.progress}%"></div></div>
    </div>
  `).join("");

  document.getElementById("dashboard-milestones").innerHTML = store.milestones.map(m => `
    <tr><td>${m.title}</td><td>${getProjectName(m.project_id)}</td><td>${m.due_date}</td><td>${badge(m.status)}</td></tr>
  `).join("");
}

// --- 2. PROJECTS CRUD ---
function renderProjects() {
  const q = document.getElementById("project-search").value.toLowerCase();
  const st = document.getElementById("project-status-filter").value;

  const list = store.projects.filter(p =>
    (p.name.toLowerCase().includes(q) || getClientName(p.client_id).toLowerCase().includes(q)) &&
    (st === "All" || p.status === st)
  );

  document.getElementById("projects-tbody").innerHTML = list.map(p => `
    <tr>
      <td>#${p.id}</td>
      <td><strong>${p.name}</strong><br><small>${p.description}</small></td>
      <td>${getClientName(p.client_id)}</td>
      <td>${p.budget}</td>
      <td><small>${p.start_date} &rarr; ${p.end_date}</small></td>
      <td>${p.progress}%<div class="progress-bar"><div class="progress-fill" style="width:${p.progress}%"></div></div></td>
      <td>${badge(p.status)}</td>
      <td>
        <button class="btn btn-outline btn-sm" onclick="openProjectModal(${p.id})"><i class="fa-solid fa-pen"></i></button>
        <button class="btn btn-danger btn-sm" onclick="deleteProject(${p.id})"><i class="fa-solid fa-trash"></i></button>
      </td>
    </tr>
  `).join("");
}

document.getElementById("project-search").addEventListener("input", renderProjects);
document.getElementById("project-status-filter").addEventListener("change", renderProjects);

function openProjectModal(id = null) {
  document.getElementById("project-form").reset();
  document.getElementById("proj-client").innerHTML = store.clients.map(c => `<option value="${c.id}">${c.company} (${c.name})</option>`).join("");
  document.getElementById("proj-id").value = id || "";
  document.getElementById("project-modal-title").textContent = id ? "Edit Project" : "Create New Project";
  if (id) {
    const p = store.projects.find(item => item.id == id);
    document.getElementById("proj-name").value = p.name;
    document.getElementById("proj-desc").value = p.description;
    document.getElementById("proj-client").value = p.client_id;
    document.getElementById("proj-status").value = p.status;
    document.getElementById("proj-budget").value = p.budget;
    document.getElementById("proj-progress").value = p.progress;
    document.getElementById("proj-start").value = p.start_date;
    document.getElementById("proj-end").value = p.end_date;
  }
  document.getElementById("project-modal").classList.remove("hidden");
}

document.getElementById("project-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const id = document.getElementById("proj-id").value;
  const payload = {
    id: id ? Number(id) : Date.now(),
    name: document.getElementById("proj-name").value,
    description: document.getElementById("proj-desc").value,
    client_id: Number(document.getElementById("proj-client").value),
    status: document.getElementById("proj-status").value,
    budget: document.getElementById("proj-budget").value,
    progress: Number(document.getElementById("proj-progress").value),
    start_date: document.getElementById("proj-start").value,
    end_date: document.getElementById("proj-end").value
  };
  if (id) {
    const idx = store.projects.findIndex(p => p.id == id);
    store.projects[idx] = payload;
  } else {
    store.projects.push(payload);
  }
  closeModals();
  saveStore();
});

function deleteProject(id) {
  if (confirm("Delete this project?")) {
    store.projects = store.projects.filter(p => p.id !== id);
    saveStore();
  }
}

// --- 3. TASKS & KANBAN ---
function switchTaskView(mode) {
  document.getElementById("kanban-board").classList.toggle("hidden", mode !== "kanban");
  document.getElementById("task-list-view").classList.toggle("hidden", mode !== "list");
}

function renderTasks() {
  const cols = { "To Do": [], "In Progress": [], "Completed": [] };
  store.tasks.forEach(t => { if (cols[t.status]) cols[t.status].push(t); });

  document.getElementById("count-todo").textContent = cols["To Do"].length;
  document.getElementById("count-progress").textContent = cols["In Progress"].length;
  document.getElementById("count-done").textContent = cols["Completed"].length;

  const renderCard = (t) => `
    <div class="kanban-card">
      <div class="kanban-meta"><span>${getProjectName(t.project_id)}</span>${badge(t.priority)}</div>
      <h4>${t.title}</h4>
      <p>${t.description}</p>
      <div class="kanban-meta">
        <span><i class="fa-solid fa-user"></i> ${t.assignee} &bull; ${t.due_date}</span>
        ${t.status !== "Completed" ? `<button class="btn btn-primary btn-sm" onclick="advanceTask(${t.id})">Move &rarr;</button>` : ""}
      </div>
    </div>
  `;

  document.getElementById("col-todo").innerHTML = cols["To Do"].map(renderCard).join("");
  document.getElementById("col-progress").innerHTML = cols["In Progress"].map(renderCard).join("");
  document.getElementById("col-done").innerHTML = cols["Completed"].map(renderCard).join("");

  document.getElementById("tasks-tbody").innerHTML = store.tasks.map(t => `
    <tr>
      <td><strong>${t.title}</strong></td>
      <td>${getProjectName(t.project_id)}</td>
      <td>${t.assignee}</td>
      <td>${badge(t.priority)}</td>
      <td>${t.due_date}</td>
      <td>${t.hours_spent}h</td>
      <td>${badge(t.status)}</td>
      <td><button class="btn btn-danger btn-sm" onclick="deleteTask(${t.id})"><i class="fa-solid fa-trash"></i></button></td>
    </tr>
  `).join("");
}

function advanceTask(id) {
  const t = store.tasks.find(item => item.id === id);
  if (t) {
    t.status = t.status === "To Do" ? "In Progress" : "Completed";
    saveStore();
  }
}

function deleteTask(id) {
  store.tasks = store.tasks.filter(t => t.id !== id);
  saveStore();
}

function openTaskModal() {
  document.getElementById("task-form").reset();
  document.getElementById("tk-project").innerHTML = store.projects.map(p => `<option value="${p.id}">${p.name}</option>`).join("");
  document.getElementById("tk-assignee").innerHTML = store.team.map(m => `<option value="${m.name}">${m.name} (${m.role})</option>`).join("");
  document.getElementById("task-modal").classList.remove("hidden");
}

document.getElementById("task-form").addEventListener("submit", (e) => {
  e.preventDefault();
  store.tasks.push({
    id: Date.now(),
    project_id: Number(document.getElementById("tk-project").value),
    title: document.getElementById("tk-title").value,
    description: document.getElementById("tk-desc").value,
    assignee: document.getElementById("tk-assignee").value,
    priority: document.getElementById("tk-priority").value,
    status: document.getElementById("tk-status").value,
    due_date: document.getElementById("tk-due").value,
    hours_spent: 0
  });
  closeModals();
  saveStore();
});

function closeModals() {
  document.querySelectorAll(".modal").forEach(m => m.classList.add("hidden"));
}

// --- 4. MILESTONES ---
document.getElementById("milestone-form").addEventListener("submit", (e) => {
  e.preventDefault();
  store.milestones.push({
    id: Math.floor(200 + Math.random() * 700),
    project_id: Number(document.getElementById("ms-project-id").value),
    title: document.getElementById("ms-title").value,
    description: document.getElementById("ms-desc").value,
    due_date: document.getElementById("ms-due").value,
    status: "Pending"
  });
  e.target.reset();
  saveStore();
});

function completeMilestone(id) {
  const m = store.milestones.find(item => item.id === id);
  if (m) { m.status = "Completed"; saveStore(); }
}

function renderMilestones() {
  document.getElementById("milestones-tbody").innerHTML = store.milestones.map(m => `
    <tr>
      <td>#MS-${m.id}</td>
      <td>${getProjectName(m.project_id)}</td>
      <td><strong>${m.title}</strong></td>
      <td>${m.description}</td>
      <td>${m.due_date}</td>
      <td>${badge(m.status)}</td>
      <td>${m.status !== "Completed" ? `<button class="btn btn-primary btn-sm" onclick="completeMilestone(${m.id})">Complete</button>` : "&check;"}</td>
    </tr>
  `).join("");
}

// --- 5. TIME TRACKING ---
document.getElementById("timelog-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const taskId = Number(document.getElementById("tl-task-id").value);
  const hrs = Number(document.getElementById("tl-hours").value);
  const task = store.tasks.find(t => t.id === taskId);
  if (task) task.hours_spent = Number(task.hours_spent) + hrs;

  store.timelogs.unshift({
    id: Math.floor(300 + Math.random() * 700),
    task_id: taskId,
    user: document.getElementById("tl-user").value,
    hours: hrs,
    date: document.getElementById("tl-date").value,
    description: document.getElementById("tl-desc").value
  });
  e.target.reset();
  saveStore();
});

function renderTimeLogs() {
  document.getElementById("timelogs-tbody").innerHTML = store.timelogs.map(l => `
    <tr>
      <td>#TL-${l.id}</td>
      <td>${getTaskTitle(l.task_id)}</td>
      <td>${l.user}</td>
      <td>${l.date}</td>
      <td><strong>${l.hours} hrs</strong></td>
      <td>${l.description}</td>
    </tr>
  `).join("");
}

// --- 6. CLIENTS ---
document.getElementById("client-form").addEventListener("submit", (e) => {
  e.preventDefault();
  store.clients.push({
    id: Date.now(),
    name: document.getElementById("cl-name").value,
    company: document.getElementById("cl-company").value,
    email: document.getElementById("cl-email").value,
    phone: document.getElementById("cl-phone").value,
    address: document.getElementById("cl-address").value
  });
  e.target.reset();
  saveStore();
});

function deleteClient(id) {
  store.clients = store.clients.filter(c => c.id !== id);
  saveStore();
}

function renderClients() {
  document.getElementById("clients-tbody").innerHTML = store.clients.map(c => {
    const count = store.projects.filter(p => p.client_id === c.id).length;
    return `
      <tr>
        <td>#${c.id}</td>
        <td><strong>${c.name}</strong></td>
        <td>${c.company}</td>
        <td>${c.email}<br><small>${c.phone}</small></td>
        <td>${c.address}</td>
        <td><span class="badge badge-blue">${count} Projects</span></td>
        <td><button class="btn btn-danger btn-sm" onclick="deleteClient(${c.id})"><i class="fa-solid fa-trash"></i></button></td>
      </tr>
    `;
  }).join("");
}

// --- 7. FILE SHARING ---
document.getElementById("file-form").addEventListener("submit", (e) => {
  e.preventDefault();
  store.files.unshift({
    id: Date.now(),
    project_id: Number(document.getElementById("fl-project-id").value),
    name: document.getElementById("fl-name").value,
    type: document.getElementById("fl-type").value,
    size: document.getElementById("fl-size").value,
    upload_date: new Date().toISOString().split("T")[0],
    uploaded_by: document.getElementById("auth-user").value
  });
  e.target.reset();
  saveStore();
});

function renderFiles() {
  document.getElementById("files-tbody").innerHTML = store.files.map(f => `
    <tr>
      <td><i class="fa-solid fa-file-lines"></i> <strong>${f.name}</strong></td>
      <td>${getProjectName(f.project_id)}</td>
      <td>${f.type}</td>
      <td>${f.size}</td>
      <td>${f.uploaded_by}</td>
      <td>${f.upload_date}</td>
      <td><button class="btn btn-outline btn-sm" onclick="alert('Downloading ${f.name}...')"><i class="fa-solid fa-download"></i></button></td>
    </tr>
  `).join("");
}

// --- 8. TEAM ---
document.getElementById("team-form").addEventListener("submit", (e) => {
  e.preventDefault();
  store.team.push({
    id: store.team.length + 1,
    name: document.getElementById("tm-name").value,
    email: document.getElementById("tm-email").value,
    role: document.getElementById("tm-role").value
  });
  e.target.reset();
  saveStore();
});

function renderTeam() {
  document.getElementById("team-tbody").innerHTML = store.team.map(m => {
    const taskCount = store.tasks.filter(t => t.assignee === m.name).length;
    const hrs = store.timelogs.filter(l => l.user === m.name).reduce((s, l) => s + Number(l.hours), 0);
    return `
      <tr>
        <td>#${m.id}</td>
        <td><strong>${m.name}</strong></td>
        <td>${m.email}</td>
        <td>${badge(m.role)}</td>
        <td>${taskCount} Tasks</td>
        <td>${hrs} hrs</td>
      </tr>
    `;
  }).join("");
}

// --- 9. REPORTS & CSV EXPORT ---
function renderReports() {
  const completedTasks = store.tasks.filter(t => t.status === "Completed").length;
  const totalHrs = store.timelogs.reduce((s, l) => s + Number(l.hours), 0);

  document.getElementById("report-kpis").innerHTML = `
    <div class="kpi-card"><div class="kpi-icon"><i class="fa-solid fa-check-double"></i></div><div><p class="kpi-label">Tasks Completed</p><h3>${completedTasks} / ${store.tasks.length}</h3></div></div>
    <div class="kpi-card"><div class="kpi-icon"><i class="fa-solid fa-hourglass-half"></i></div><div><p class="kpi-label">Total Billable Hours</p><h3>${totalHrs} hrs</h3></div></div>
  `;

  document.getElementById("reports-tbody").innerHTML = store.projects.map(p => {
    const pTasks = store.tasks.filter(t => t.project_id === p.id);
    const done = pTasks.filter(t => t.status === "Completed").length;
    const hrs = pTasks.reduce((s, t) => s + Number(t.hours_spent), 0);
    return `
      <tr>
        <td><strong>${p.name}</strong></td>
        <td>${getClientName(p.client_id)}</td>
        <td>${p.budget}</td>
        <td>${done} / ${pTasks.length}</td>
        <td>${hrs} hrs</td>
        <td>${badge(p.status)}</td>
      </tr>
    `;
  }).join("");
}

function exportCSV() {
  let csv = "Project ID,Project Name,Client,Budget,Progress,Status\n";
  store.projects.forEach(p => {
    csv += `${p.id},"${p.name}","${getClientName(p.client_id)}","${p.budget}",${p.progress}%,${p.status}\n`;
  });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
  a.download = "ProjectPro_Report.csv";
  a.click();
}

function populateDropdowns() {
  const projOpts = store.projects.map(p => `<option value="${p.id}">${p.name}</option>`).join("");
  document.getElementById("ms-project-id").innerHTML = projOpts;
  document.getElementById("fl-project-id").innerHTML = projOpts;
  document.getElementById("tl-task-id").innerHTML = store.tasks.map(t => `<option value="${t.id}">${t.title}</option>`).join("");
  document.getElementById("tl-user").innerHTML = store.team.map(m => `<option value="${m.name}">${m.name}</option>`).join("");
}

function renderAll() {
  populateDropdowns();
  renderDashboard();
  renderProjects();
  renderTasks();
  renderMilestones();
  renderTimeLogs();
  renderClients();
  renderFiles();
  renderTeam();
  renderReports();
}

renderAll();