# ProjectPro – Client Project Management Platform

**Internship Task ID:** `WD-SW-005`  
**Student Code:** `DAS-SW-005`  
**Domain:** Project Management  
**Company:** Data Alcott Systems (`freeinternships.in`)

---

## 🔗 Project Links
- **Live Website:** `[Insert Your GitHub Pages / Vercel URL Here]`
- **GitHub Repository:** `[Insert Your Public GitHub Repository URL Here]`
- **Demo Video (YouTube):** `[Insert Your Unlisted/Public YouTube Demo Link Here]`
- **Internship Portal:** https://freeinternships.in

---

## 📖 Project Overview
**ProjectPro** is a responsive, frontend-only **Client Project Management & Collaboration Platform** built using HTML5, CSS3, and Vanilla JavaScript (`localStorage`). It streamlines project delivery, client collaboration, task assignment via Kanban and List views, milestone tracking, work-hour logging, file sharing, and executive reporting without requiring an external backend database.

---

## ✨ Key Features & Modules
1. **Role-Based Login / Workspace Switcher:** Simulated authentication supporting `Project Manager`, `Admin`, `Team Member`, and `Client` roles.
2. **Executive Dashboard:** Real-time KPI cards (*Active Projects*, *Total Tasks*, *Logged Hours*, *Total Clients*), project budget/completion progress bars, and upcoming milestone deadlines.
3. **Project Management (CRUD):** Create, view, edit, search, filter by status (`Planning`, `In Progress`, `On Hold`, `Completed`, `Cancelled`), and delete client projects.
4. **Task Management & Kanban Board:** Switch seamlessly between a 3-column **Kanban Board** (`To Do`, `In Progress`, `Completed`) and a **List View**, assign tasks with priority levels (`Critical`, `High`, `Medium`, `Low`), and advance task stages.
5. **Milestone Tracking:** Set project deliverables with target due dates and mark milestones as completed.
6. **Time Tracking:** Log billable work hours per task and team member, automatically updating total task hours.
7. **Client Management:** Maintain client organization records, contact details, locations, and active project counts.
8. **File Sharing:** Upload and organize project deliverables (Figma designs, PDF specifications, source archives, spreadsheets) with simulated downloads.
9. **Team Management:** Manage team members across roles (`Project Manager`, `Developer`, `Designer`, `QA`, `Analyst`) with live workload and logged-hour tracking.
10. **Performance Reports & CSV Export:** View financial and delivery summaries per project and export data to `.csv`.

---

## 🛠️ Tech Stack & Design System
- **Frontend:** HTML5, CSS3 (Flexbox & CSS Grid), Vanilla JavaScript (ES6+)
- **Icons:** Font Awesome 6.5
- **Data Storage:** JavaScript Arrays/Objects with Browser `localStorage` persistence (includes a *Reset Sample Data* option)
- **Color Palette:** Sky Blue (`#0EA5E9`), White (`#FFFFFF`), Light Blue (`#E0F2FE`)

---

## 📁 Folder Structure
```text
client-project-management/
├── index.html      # Semantic HTML structure for all 10 modules & modals
├── style.css       # Responsive styling, Kanban grid & mobile navigation
├── script.js       # CRUD logic, localStorage state, Kanban & CSV export
└── README.md       # Project documentation & setup guide
```

---

## 🚀 Setup & Local Execution
1. Clone or download this repository:
   ```bash
   git clone https://github.com/<your-username>/client-project-management.git
   ```
2. Navigate into the project folder:
   ```bash
   cd client-project-management
   ```
3. Open `index.html` directly in any modern web browser (Chrome, Edge, Firefox, Safari).

---

## 🌐 Deploying on GitHub Pages
1. Push `index.html`, `style.css`, `script.js`, and `README.md` to a **Public** GitHub repository.
2. Go to **Settings → Pages** in your repository.
3. Under **Build and deployment → Branch**, select `main` and `/ (root)`, then click **Save**.
4. Your live site will be published at `https://<your-username>.github.io/<repo-name>/`.
