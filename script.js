// ---------------------------------------
// CareerPilot Data
// ---------------------------------------

const roadmapData = [
    {
        id: "frontend",
        title: "Frontend Development",
        icon: "fa-code",
        description: "Create responsive and interactive websites using modern frontend technologies.",
        skills: [
            "HTML Fundamentals",
            "CSS and Responsive Design",
            "JavaScript Basics",
            "DOM Manipulation",
            "Git and GitHub",
            "Frontend Projects"
        ]
    },

    {
        id: "data",
        title: "Data Analytics",
        icon: "fa-chart-column",
        description: "Transform raw data into meaningful business insights and visual reports.",
        skills: [
            "Excel Fundamentals",
            "SQL Queries",
            "Python Basics",
            "Pandas and NumPy",
            "Power BI",
            "Data Analytics Project"
        ]
    },

    {
        id: "ai",
        title: "AI and Machine Learning",
        icon: "fa-brain",
        description: "Build intelligent systems using Python, data and machine learning algorithms.",
        skills: [
            "Python Programming",
            "Statistics Basics",
            "NumPy and Pandas",
            "Machine Learning",
            "Model Evaluation",
            "Machine Learning Project"
        ]
    },

    {
        id: "cyber",
        title: "Cybersecurity",
        icon: "fa-shield-halved",
        description: "Learn how to secure systems, networks and digital information.",
        skills: [
            "Networking Basics",
            "Linux Fundamentals",
            "Security Concepts",
            "Web Security",
            "Ethical Hacking Basics",
            "Cybersecurity Project"
        ]
    }
];


const skillData = {
    frontend: {
        title: "Frontend Developer",
        skills: [
            "HTML",
            "CSS",
            "JavaScript",
            "Responsive Design",
            "DOM",
            "Git",
            "GitHub",
            "Accessibility"
        ]
    },

    data: {
        title: "Data Analyst",
        skills: [
            "Excel",
            "SQL",
            "Python",
            "Pandas",
            "Power BI",
            "Statistics",
            "Data Cleaning",
            "Data Visualization"
        ]
    },

    ai: {
        title: "AI Engineer",
        skills: [
            "Python",
            "NumPy",
            "Pandas",
            "Statistics",
            "Machine Learning",
            "Data Structures",
            "Model Evaluation",
            "Git"
        ]
    },

    cyber: {
        title: "Cybersecurity Analyst",
        skills: [
            "Networking",
            "Linux",
            "Python",
            "Web Security",
            "Cryptography",
            "Threat Analysis",
            "Security Tools",
            "Git"
        ]
    }
};


const resumeChecklistData = [
    {
        title: "Professional contact information",
        description: "Add your name, email, mobile number and LinkedIn profile."
    },

    {
        title: "Clear career objective",
        description: "Write a focused objective suitable for your target role."
    },

    {
        title: "Relevant technical skills",
        description: "Mention only skills that support the job requirements."
    },

    {
        title: "Strong academic projects",
        description: "Explain what you built, the technologies used and your contribution."
    },

    {
        title: "Internship or practical experience",
        description: "Add responsibilities, tools and measurable outcomes."
    },

    {
        title: "Action-oriented sentences",
        description: "Use words such as developed, analysed, designed and implemented."
    },

    {
        title: "Quantified achievements",
        description: "Use numbers wherever possible to show your impact."
    },

    {
        title: "ATS-friendly structure",
        description: "Use standard headings and avoid complicated tables."
    },

    {
        title: "Correct grammar and spelling",
        description: "Carefully proofread every sentence before applying."
    },

    {
        title: "One or two page length",
        description: "Keep your resume concise and relevant."
    }
];


const resources = [
    {
        title: "Coding Practice Roadmap",
        description: "A structured guide for practising programming concepts and coding questions.",
        category: "coding",
        icon: "fa-code",
        type: "Roadmap"
    },

    {
        title: "Technical Interview Checklist",
        description: "Prepare important concepts, projects and frequently asked interview topics.",
        category: "interview",
        icon: "fa-comments",
        type: "Checklist"
    },

    {
        title: "Resume Writing Guide",
        description: "Learn how to write concise, professional and ATS-friendly resume content.",
        category: "resume",
        icon: "fa-file-lines",
        type: "Guide"
    },

    {
        title: "Career Selection Framework",
        description: "Compare your interests, strengths and opportunities before choosing a career.",
        category: "career",
        icon: "fa-compass",
        type: "Framework"
    },

    {
        title: "JavaScript Practice Plan",
        description: "Improve JavaScript through small exercises and frontend mini projects.",
        category: "coding",
        icon: "fa-laptop-code",
        type: "Practice"
    },

    {
        title: "HR Interview Preparation",
        description: "Prepare confident answers for introductions, strengths and career goals.",
        category: "interview",
        icon: "fa-user-tie",
        type: "Interview"
    },

    {
        title: "ATS Keyword Strategy",
        description: "Understand how to match important resume keywords with a job description.",
        category: "resume",
        icon: "fa-magnifying-glass-chart",
        type: "Strategy"
    },

    {
        title: "Placement Preparation Plan",
        description: "Organise coding, aptitude, projects and interview preparation effectively.",
        category: "career",
        icon: "fa-calendar-check",
        type: "Planner"
    }
];


const badgeDefinitions = [
    {
        id: "first-task",
        title: "First Step",
        description: "Complete your first planner task.",
        icon: "fa-shoe-prints"
    },

    {
        id: "roadmap-starter",
        title: "Roadmap Starter",
        description: "Complete one career roadmap step.",
        icon: "fa-route"
    },

    {
        id: "resume-ready",
        title: "Resume Ready",
        description: "Achieve a resume score of at least 80%.",
        icon: "fa-file-circle-check"
    },

    {
        id: "skill-builder",
        title: "Skill Builder",
        description: "Reach at least 50% in your skill analysis.",
        icon: "fa-chart-line"
    },

    {
        id: "career-hunter",
        title: "Career Hunter",
        description: "Track at least three internship applications.",
        icon: "fa-briefcase"
    },

    {
        id: "focus-master",
        title: "Focus Master",
        description: "Complete one full focus session.",
        icon: "fa-bolt"
    }
];


// ---------------------------------------
// Local Storage
// ---------------------------------------

let tasks = JSON.parse(localStorage.getItem("careerPilotTasks")) || [];

let applications =
    JSON.parse(localStorage.getItem("careerPilotApplications")) || [];

let roadmapProgress =
    JSON.parse(localStorage.getItem("careerPilotRoadmaps")) || {};

let resumeChecks =
    JSON.parse(localStorage.getItem("careerPilotResume")) || [];

let skillAnalysis =
    JSON.parse(localStorage.getItem("careerPilotSkillAnalysis")) || {
        score: 0,
        career: ""
    };

let focusSessions =
    Number(localStorage.getItem("careerPilotFocusSessions")) || 0;

let selectedRoadmap = "frontend";
let selectedCareer = "frontend";
let selectedSkills = [];


// ---------------------------------------
// DOM Elements
// ---------------------------------------

const loader = document.getElementById("loader");

const sidebar = document.getElementById("sidebar");
const menuButton = document.getElementById("menuButton");
const mobileOverlay = document.getElementById("mobileOverlay");

const pageTitle = document.getElementById("pageTitle");

const themeButton = document.getElementById("themeButton");

const toast = document.getElementById("toast");
const toastMessage = document.getElementById("toastMessage");


// ---------------------------------------
// Loading Screen
// ---------------------------------------

window.addEventListener("load", () => {
    setTimeout(() => {
        loader.classList.add("hide");
    }, 900);
});


// ---------------------------------------
// Navigation
// ---------------------------------------

const pageNames = {
    dashboard: "Dashboard",
    roadmaps: "Career Roadmaps",
    planner: "Study Planner",
    skills: "Skill Gap Analyzer",
    resume: "Resume Checklist",
    internships: "Internship Tracker",
    resources: "Learning Resources",
    achievements: "Achievements"
};


document.querySelectorAll(".nav-item").forEach((button) => {
    button.addEventListener("click", () => {
        openSection(button.dataset.section);
    });
});


function openSection(sectionId) {
    document.querySelectorAll(".page-section").forEach((section) => {
        section.classList.remove("active");
    });

    document.querySelectorAll(".nav-item").forEach((button) => {
        button.classList.remove("active");
    });

    document.getElementById(sectionId).classList.add("active");

    const activeButton = document.querySelector(
        `.nav-item[data-section="${sectionId}"]`
    );

    if (activeButton) {
        activeButton.classList.add("active");
    }

    pageTitle.textContent = pageNames[sectionId];

    sidebar.classList.remove("open");
    mobileOverlay.classList.remove("show");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


menuButton.addEventListener("click", () => {
    sidebar.classList.toggle("open");
    mobileOverlay.classList.toggle("show");
});


mobileOverlay.addEventListener("click", () => {
    sidebar.classList.remove("open");
    mobileOverlay.classList.remove("show");
});


// ---------------------------------------
// Theme
// ---------------------------------------

const savedTheme = localStorage.getItem("careerPilotTheme");

if (savedTheme === "dark") {
    document.body.classList.add("dark-mode");
    themeButton.innerHTML = `<i class="fa-solid fa-sun"></i>`;
}


themeButton.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");

    const darkMode = document.body.classList.contains("dark-mode");

    themeButton.innerHTML = darkMode
        ? `<i class="fa-solid fa-sun"></i>`
        : `<i class="fa-solid fa-moon"></i>`;

    localStorage.setItem(
        "careerPilotTheme",
        darkMode ? "dark" : "light"
    );
});


// ---------------------------------------
// Toast
// ---------------------------------------

let toastTimer;

function showToast(message) {
    clearTimeout(toastTimer);

    toastMessage.textContent = message;
    toast.classList.add("show");

    toastTimer = setTimeout(() => {
        toast.classList.remove("show");
    }, 2600);
}


// ---------------------------------------
// Modal Functions
// ---------------------------------------

function openModal(modalId) {
    document.getElementById(modalId).classList.add("show");
}


function closeModal(modalId) {
    document.getElementById(modalId).classList.remove("show");
}


document.querySelectorAll(".modal-close").forEach((button) => {
    button.addEventListener("click", () => {
        closeModal(button.dataset.close);
    });
});


document.querySelectorAll(".modal").forEach((modal) => {
    modal.addEventListener("click", (event) => {
        if (event.target === modal) {
            modal.classList.remove("show");
        }
    });
});


document.getElementById("openTaskModal").addEventListener("click", showTaskModal);

function showTaskModal() {
    const today = new Date().toISOString().split("T")[0];

    document.getElementById("taskDate").value = today;

    openModal("taskModal");
}


document
    .getElementById("openInternshipModal")
    .addEventListener("click", () => {
        openModal("internshipModal");
    });


// ---------------------------------------
// Task Planner
// ---------------------------------------

const taskForm = document.getElementById("taskForm");

taskForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const newTask = {
        id: Date.now(),
        title: document.getElementById("taskTitle").value.trim(),
        category: document.getElementById("taskCategory").value,
        priority: document.getElementById("taskPriority").value,
        date: document.getElementById("taskDate").value,
        duration: document.getElementById("taskDuration").value.trim(),
        completed: false
    };

    tasks.unshift(newTask);

    saveTasks();
    taskForm.reset();
    closeModal("taskModal");

    showToast("Study task added successfully");

    renderTasks();
    updateDashboard();
    renderBadges();
});


function saveTasks() {
    localStorage.setItem("careerPilotTasks", JSON.stringify(tasks));
}


function toggleTask(taskId) {
    tasks = tasks.map((task) => {
        if (task.id === taskId) {
            return {
                ...task,
                completed: !task.completed
            };
        }

        return task;
    });

    saveTasks();

    renderTasks();
    updateDashboard();
    renderBadges();
}


function deleteTask(taskId) {
    tasks = tasks.filter((task) => task.id !== taskId);

    saveTasks();

    renderTasks();
    updateDashboard();
    renderBadges();

    showToast("Task removed");
}


function renderTasks() {
    const plannerTaskList = document.getElementById("plannerTaskList");
    const emptyState = document.getElementById("plannerEmptyState");

    const searchValue = document
        .getElementById("taskSearch")
        .value.toLowerCase();

    const filterValue = document.getElementById("taskFilter").value;

    let filteredTasks = tasks.filter((task) => {
        const matchesSearch =
            task.title.toLowerCase().includes(searchValue) ||
            task.category.toLowerCase().includes(searchValue);

        let matchesFilter = true;

        if (filterValue === "pending") {
            matchesFilter = !task.completed;
        }

        if (filterValue === "completed") {
            matchesFilter = task.completed;
        }

        if (filterValue === "high") {
            matchesFilter = task.priority === "high";
        }

        return matchesSearch && matchesFilter;
    });

    plannerTaskList.innerHTML = "";

    if (filteredTasks.length === 0) {
        emptyState.style.display = "block";
    } else {
        emptyState.style.display = "none";
    }

    filteredTasks.forEach((task) => {
        const taskElement = document.createElement("article");

        taskElement.className =
            `planner-task ${task.completed ? "completed" : ""}`;

        taskElement.innerHTML = `
            <button class="planner-task-check"
                onclick="toggleTask(${task.id})">
                ${task.completed ? '<i class="fa-solid fa-check"></i>' : ""}
            </button>

            <div class="planner-task-content">
                <h3>${escapeHTML(task.title)}</h3>

                <div class="planner-task-meta">
                    <span>
                        <i class="fa-solid fa-layer-group"></i>
                        ${escapeHTML(task.category)}
                    </span>

                    <span>
                        <i class="fa-regular fa-calendar"></i>
                        ${formatDate(task.date)}
                    </span>

                    <span>
                        <i class="fa-regular fa-clock"></i>
                        ${escapeHTML(task.duration)}
                    </span>
                </div>
            </div>

            <span class="task-priority ${task.priority}">
                ${task.priority}
            </span>

            <button class="delete-task"
                onclick="deleteTask(${task.id})">
                <i class="fa-solid fa-trash"></i>
            </button>
        `;

        plannerTaskList.appendChild(taskElement);
    });

    updatePlannerSummary();
}


function updatePlannerSummary() {
    const completedTasks = tasks.filter((task) => task.completed).length;
    const pendingTasks = tasks.length - completedTasks;

    const rate =
        tasks.length === 0
            ? 0
            : Math.round((completedTasks / tasks.length) * 100);

    document.getElementById("totalPlannerTasks").textContent = tasks.length;
    document.getElementById("completedPlannerTasks").textContent =
        completedTasks;

    document.getElementById("pendingPlannerTasks").textContent =
        pendingTasks;

    document.getElementById("plannerCompletionRate").textContent =
        `${rate}%`;
}


document.getElementById("taskSearch").addEventListener("input", renderTasks);
document.getElementById("taskFilter").addEventListener("change", renderTasks);


// ---------------------------------------
// Career Roadmaps
// ---------------------------------------

function renderRoadmapCards() {
    const roadmapGrid = document.getElementById("roadmapGrid");

    roadmapGrid.innerHTML = "";

    roadmapData.forEach((roadmap) => {
        const completedSteps =
            (roadmapProgress[roadmap.id] || []).length;

        const percentage = Math.round(
            (completedSteps / roadmap.skills.length) * 100
        );

        const card = document.createElement("article");

        card.className =
            `roadmap-card ${selectedRoadmap === roadmap.id ? "active" : ""}`;

        card.innerHTML = `
            <div class="roadmap-card-icon">
                <i class="fa-solid ${roadmap.icon}"></i>
            </div>

            <h3>${roadmap.title}</h3>

            <p>${roadmap.description}</p>

            <div class="roadmap-card-footer">
                <span>${roadmap.skills.length} learning steps</span>
                <strong>${percentage}%</strong>
            </div>
        `;

        card.addEventListener("click", () => {
            selectedRoadmap = roadmap.id;

            renderRoadmapCards();
            renderRoadmapDetail();
        });

        roadmapGrid.appendChild(card);
    });
}


function renderRoadmapDetail() {
    const roadmap = roadmapData.find(
        (item) => item.id === selectedRoadmap
    );

    const completedSteps = roadmapProgress[selectedRoadmap] || [];

    const percentage = Math.round(
        (completedSteps.length / roadmap.skills.length) * 100
    );

    document.getElementById("roadmapTitle").textContent =
        roadmap.title;

    document.getElementById("roadmapDescription").textContent =
        roadmap.description;

    document.getElementById("roadmapPercentage").textContent =
        `${percentage}%`;

    document.getElementById("roadmapProgressBar").style.width =
        `${percentage}%`;

    const roadmapSteps = document.getElementById("roadmapSteps");

    roadmapSteps.innerHTML = "";

    roadmap.skills.forEach((skill, index) => {
        const isCompleted = completedSteps.includes(index);

        const step = document.createElement("article");

        step.className =
            `roadmap-step ${isCompleted ? "completed" : ""}`;

        step.innerHTML = `
            <button class="roadmap-step-button"
                onclick="toggleRoadmapStep('${selectedRoadmap}', ${index})">
                ${isCompleted ? '<i class="fa-solid fa-check"></i>' : ""}
            </button>

            <div>
                <span class="roadmap-step-number">
                    STEP ${String(index + 1).padStart(2, "0")}
                </span>

                <h4>${skill}</h4>
            </div>
        `;

        roadmapSteps.appendChild(step);
    });
}


function toggleRoadmapStep(roadmapId, stepIndex) {
    const completedSteps = roadmapProgress[roadmapId] || [];

    if (completedSteps.includes(stepIndex)) {
        roadmapProgress[roadmapId] =
            completedSteps.filter((step) => step !== stepIndex);
    } else {
        roadmapProgress[roadmapId] =
            [...completedSteps, stepIndex];
    }

    localStorage.setItem(
        "careerPilotRoadmaps",
        JSON.stringify(roadmapProgress)
    );

    renderRoadmapCards();
    renderRoadmapDetail();
    updateDashboard();
    renderBadges();
}


// ---------------------------------------
// Skill Gap Analyzer
// ---------------------------------------

function renderCareerSelector() {
    const careerSelector = document.getElementById("careerSelector");

    careerSelector.innerHTML = "";

    Object.entries(skillData).forEach(([careerId, career]) => {
        const button = document.createElement("button");

        button.className =
            `career-option ${selectedCareer === careerId ? "active" : ""}`;

        button.innerHTML = `
            <i class="fa-solid fa-compass"></i>
            ${career.title}
        `;

        button.addEventListener("click", () => {
            selectedCareer = careerId;
            selectedSkills = [];

            renderCareerSelector();
            renderCurrentSkills();
        });

        careerSelector.appendChild(button);
    });
}


function renderCurrentSkills() {
    const currentSkills = document.getElementById("currentSkills");

    currentSkills.innerHTML = "";

    skillData[selectedCareer].skills.forEach((skill) => {
        const button = document.createElement("button");

        button.className =
            `skill-option ${selectedSkills.includes(skill) ? "selected" : ""}`;

        button.textContent = skill;

        button.addEventListener("click", () => {
            if (selectedSkills.includes(skill)) {
                selectedSkills =
                    selectedSkills.filter((item) => item !== skill);
            } else {
                selectedSkills.push(skill);
            }

            renderCurrentSkills();
        });

        currentSkills.appendChild(button);
    });
}


document
    .getElementById("analyseSkillsButton")
    .addEventListener("click", analyseSkills);


function analyseSkills() {
    const career = skillData[selectedCareer];

    const matchedSkills = career.skills.filter((skill) =>
        selectedSkills.includes(skill)
    );

    const missingSkills = career.skills.filter((skill) =>
        !selectedSkills.includes(skill)
    );

    const score = Math.round(
        (matchedSkills.length / career.skills.length) * 100
    );

    skillAnalysis = {
        score,
        career: selectedCareer
    };

    localStorage.setItem(
        "careerPilotSkillAnalysis",
        JSON.stringify(skillAnalysis)
    );

    document
        .getElementById("skillResultPlaceholder")
        .classList.add("hidden");

    document
        .getElementById("skillResultContent")
        .classList.remove("hidden");

    document.getElementById("skillScoreValue").textContent =
        `${score}%`;

    document.getElementById("skillScoreCircle").style.background =
        `conic-gradient(var(--primary) ${score}%, var(--surface-soft) ${score}%)`;

    document.getElementById("skillResultTitle").textContent =
        `${career.title} Skill Match`;

    let message = "You have started building the right skills.";

    if (score >= 75) {
        message =
            "Excellent progress. Focus on projects and interview preparation.";
    } else if (score >= 50) {
        message =
            "Good foundation. Continue learning the missing skills.";
    } else if (score < 50) {
        message =
            "You are at the beginning of this roadmap. Learn one skill at a time.";
    }

    document.getElementById("skillResultMessage").textContent = message;

    document.getElementById("matchedSkills").innerHTML =
        matchedSkills.length
            ? matchedSkills.map((skill) => `<span>${skill}</span>`).join("")
            : "<span>No skills selected</span>";

    document.getElementById("missingSkills").innerHTML =
        missingSkills.length
            ? missingSkills.map((skill) => `<span>${skill}</span>`).join("")
            : "<span>All required skills completed</span>";

    updateDashboard();
    renderBadges();

    showToast("Skill analysis completed");
}


// ---------------------------------------
// Resume Checklist
// ---------------------------------------

function renderResumeChecklist() {
    const resumeChecklist = document.getElementById("resumeChecklist");

    resumeChecklist.innerHTML = "";

    resumeChecklistData.forEach((item, index) => {
        const isCompleted = resumeChecks.includes(index);

        const checklistItem = document.createElement("article");

        checklistItem.className =
            `resume-check-item ${isCompleted ? "completed" : ""}`;

        checklistItem.innerHTML = `
            <div class="resume-checkbox">
                ${isCompleted ? '<i class="fa-solid fa-check"></i>' : ""}
            </div>

            <div>
                <h4>${item.title}</h4>
                <p>${item.description}</p>
            </div>
        `;

        checklistItem.addEventListener("click", () => {
            toggleResumeCheck(index);
        });

        resumeChecklist.appendChild(checklistItem);
    });

    updateResumeScore();
}


function toggleResumeCheck(index) {
    if (resumeChecks.includes(index)) {
        resumeChecks =
            resumeChecks.filter((item) => item !== index);
    } else {
        resumeChecks.push(index);
    }

    localStorage.setItem(
        "careerPilotResume",
        JSON.stringify(resumeChecks)
    );

    renderResumeChecklist();
    updateDashboard();
    renderBadges();
}


function updateResumeScore() {
    const score = Math.round(
        (resumeChecks.length / resumeChecklistData.length) * 100
    );

    document.getElementById("resumeScoreValue").textContent =
        `${score}%`;

    document.getElementById("resumeChecklistCount").textContent =
        `${resumeChecks.length} / ${resumeChecklistData.length}`;

    document.getElementById("resumeScoreRing").style.background =
        `conic-gradient(var(--primary) ${score}%, var(--surface-soft) ${score}%)`;

    let heading = "Start your resume review";
    let message =
        "Check each completed item to calculate your resume readiness.";

    if (score >= 80) {
        heading = "Your resume looks application-ready";
        message =
            "Review it once more and customise it for each opportunity.";
    } else if (score >= 50) {
        heading = "Your resume is progressing well";
        message =
            "Complete the remaining checklist items before applying.";
    } else if (score > 0) {
        heading = "Your resume needs more work";
        message =
            "Improve each section gradually to build a stronger profile.";
    }

    document.getElementById("resumeScoreHeading").textContent =
        heading;

    document.getElementById("resumeScoreMessage").textContent =
        message;
}


document.getElementById("resetResume").addEventListener("click", () => {
    resumeChecks = [];

    localStorage.setItem(
        "careerPilotResume",
        JSON.stringify(resumeChecks)
    );

    renderResumeChecklist();
    updateDashboard();
    renderBadges();

    showToast("Resume checklist reset");
});


// ---------------------------------------
// Internship Tracker
// ---------------------------------------

const internshipForm = document.getElementById("internshipForm");

internshipForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const newApplication = {
        id: Date.now(),
        company: document.getElementById("companyName").value.trim(),
        role: document.getElementById("internshipRole").value.trim(),
        status: document.getElementById("internshipStatus").value,
        deadline: document.getElementById("internshipDeadline").value,
        mode: document.getElementById("internshipMode").value,
        stipend:
            document.getElementById("internshipStipend").value.trim() ||
            "Not mentioned"
    };

    applications.unshift(newApplication);

    saveApplications();

    internshipForm.reset();
    closeModal("internshipModal");

    renderApplications();
    updateDashboard();
    renderBadges();

    showToast("Internship application added");
});


function saveApplications() {
    localStorage.setItem(
        "careerPilotApplications",
        JSON.stringify(applications)
    );
}


function updateApplicationStatus(applicationId, newStatus) {
    applications = applications.map((application) => {
        if (application.id === applicationId) {
            return {
                ...application,
                status: newStatus
            };
        }

        return application;
    });

    saveApplications();

    renderApplications();
    updateDashboard();
    renderBadges();

    showToast("Application status updated");
}


function deleteApplication(applicationId) {
    applications = applications.filter(
        (application) => application.id !== applicationId
    );

    saveApplications();

    renderApplications();
    updateDashboard();
    renderBadges();

    showToast("Application removed");
}


function renderApplications() {
    const statuses = ["saved", "applied", "interview", "selected"];

    statuses.forEach((status) => {
        const list = document.getElementById(`${status}List`);

        const statusApplications =
            applications.filter(
                (application) => application.status === status
            );

        list.innerHTML = "";

        statusApplications.forEach((application) => {
            const card = document.createElement("article");

            card.className = "application-card";

            card.innerHTML = `
                <div class="application-card-header">
                    <div class="company-logo">
                        ${escapeHTML(application.company.charAt(0).toUpperCase())}
                    </div>

                    <button class="delete-application"
                        onclick="deleteApplication(${application.id})">
                        <i class="fa-solid fa-trash"></i>
                    </button>
                </div>

                <h4>${escapeHTML(application.role)}</h4>

                <p>${escapeHTML(application.company)}</p>

                <div class="application-tags">
                    <span>${escapeHTML(application.mode)}</span>
                    <span>${escapeHTML(application.stipend)}</span>
                </div>

                <div class="application-deadline">
                    <i class="fa-regular fa-calendar"></i>
                    Deadline: ${formatDate(application.deadline)}
                </div>

                <select class="application-status-select"
                    onchange="updateApplicationStatus(
                        ${application.id},
                        this.value
                    )">

                    <option value="saved"
                        ${application.status === "saved" ? "selected" : ""}>
                        Saved
                    </option>

                    <option value="applied"
                        ${application.status === "applied" ? "selected" : ""}>
                        Applied
                    </option>

                    <option value="interview"
                        ${application.status === "interview" ? "selected" : ""}>
                        Interview
                    </option>

                    <option value="selected"
                        ${application.status === "selected" ? "selected" : ""}>
                        Selected
                    </option>
                </select>
            `;

            list.appendChild(card);
        });

        document.getElementById(`${status}ColumnCount`).textContent =
            statusApplications.length;

        document.getElementById(
            `${status}ApplicationCount`
        ).textContent = statusApplications.length;
    });
}


// ---------------------------------------
// Resources
// ---------------------------------------

function renderResources(filter = "all") {
    const resourceGrid = document.getElementById("resourceGrid");

    resourceGrid.innerHTML = "";

    const filteredResources =
        filter === "all"
            ? resources
            : resources.filter(
                (resource) => resource.category === filter
            );

    filteredResources.forEach((resource) => {
        const card = document.createElement("article");

        card.className = "resource-card";

        card.innerHTML = `
            <div class="resource-icon">
                <i class="fa-solid ${resource.icon}"></i>
            </div>

            <h3>${resource.title}</h3>

            <p>${resource.description}</p>

            <div class="resource-card-footer">
                <span>${resource.category}</span>

                <button onclick="showToast(
                    '${resource.title} selected'
                )">
                    ${resource.type}
                    <i class="fa-solid fa-arrow-right"></i>
                </button>
            </div>
        `;

        resourceGrid.appendChild(card);
    });
}


document
    .querySelectorAll(".resource-filter-button")
    .forEach((button) => {
        button.addEventListener("click", () => {
            document
                .querySelectorAll(".resource-filter-button")
                .forEach((item) => item.classList.remove("active"));

            button.classList.add("active");

            renderResources(button.dataset.resource);
        });
    });


// ---------------------------------------
// Focus Timer
// ---------------------------------------

let timerMinutes = 25;
let timerSeconds = timerMinutes * 60;
let timerInterval = null;
let timerRunning = false;

const timerDisplay = document.getElementById("timerDisplay");
const timerProgress = document.getElementById("timerProgress");
const timerStart = document.getElementById("timerStart");

const timerCircumference = 590.6;


function updateTimerDisplay() {
    const minutes = Math.floor(timerSeconds / 60);
    const seconds = timerSeconds % 60;

    timerDisplay.textContent =
        `${String(minutes).padStart(2, "0")}:` +
        `${String(seconds).padStart(2, "0")}`;

    const totalSeconds = timerMinutes * 60;

    const progress =
        totalSeconds === 0
            ? 0
            : timerSeconds / totalSeconds;

    const offset =
        timerCircumference * (1 - progress);

    timerProgress.style.strokeDashoffset = offset;
}


function startTimer() {
    if (timerRunning) {
        clearInterval(timerInterval);
        timerRunning = false;

        timerStart.innerHTML = `
            <i class="fa-solid fa-play"></i>
            Continue
        `;

        return;
    }

    timerRunning = true;

    timerStart.innerHTML = `
        <i class="fa-solid fa-pause"></i>
        Pause
    `;

    timerInterval = setInterval(() => {
        if (timerSeconds > 0) {
            timerSeconds--;
            updateTimerDisplay();
        } else {
            clearInterval(timerInterval);

            timerRunning = false;
            focusSessions++;

            localStorage.setItem(
                "careerPilotFocusSessions",
                focusSessions
            );

            timerStart.innerHTML = `
                <i class="fa-solid fa-play"></i>
                Start Again
            `;

            showToast("Focus session completed");

            timerSeconds = timerMinutes * 60;

            updateTimerDisplay();
            renderBadges();
        }
    }, 1000);
}


timerStart.addEventListener("click", startTimer);


document.getElementById("timerReset").addEventListener("click", () => {
    clearInterval(timerInterval);

    timerRunning = false;
    timerSeconds = timerMinutes * 60;

    timerStart.innerHTML = `
        <i class="fa-solid fa-play"></i>
        Start Focus
    `;

    updateTimerDisplay();
});


document.querySelectorAll(".timer-preset").forEach((button) => {
    button.addEventListener("click", () => {
        clearInterval(timerInterval);

        timerRunning = false;
        timerMinutes = Number(button.dataset.minutes);
        timerSeconds = timerMinutes * 60;

        document.querySelectorAll(".timer-preset").forEach((item) => {
            item.classList.remove("active");
        });

        button.classList.add("active");

        timerStart.innerHTML = `
            <i class="fa-solid fa-play"></i>
            Start Focus
        `;

        updateTimerDisplay();
    });
});


// ---------------------------------------
// Achievements
// ---------------------------------------

function getUnlockedBadges() {
    const completedTasks =
        tasks.filter((task) => task.completed).length;

    const completedRoadmapSteps =
        Object.values(roadmapProgress)
            .flat()
            .length;

    const resumeScore =
        Math.round(
            (resumeChecks.length / resumeChecklistData.length) * 100
        );

    return {
        "first-task": completedTasks >= 1,
        "roadmap-starter": completedRoadmapSteps >= 1,
        "resume-ready": resumeScore >= 80,
        "skill-builder": skillAnalysis.score >= 50,
        "career-hunter": applications.length >= 3,
        "focus-master": focusSessions >= 1
    };
}


function renderBadges() {
    const badgeGrid = document.getElementById("badgeGrid");
    const unlockedMap = getUnlockedBadges();

    badgeGrid.innerHTML = "";

    let unlockedCount = 0;

    badgeDefinitions.forEach((badge) => {
        const unlocked = unlockedMap[badge.id];

        if (unlocked) {
            unlockedCount++;
        }

        const card = document.createElement("article");

        card.className =
            `badge-card ${unlocked ? "unlocked" : "locked"}`;

        card.innerHTML = `
            <div class="badge-icon">
                <i class="fa-solid ${badge.icon}"></i>
            </div>

            <h3>${badge.title}</h3>

            <p>${badge.description}</p>

            <span class="badge-status">
                ${unlocked ? "UNLOCKED" : "LOCKED"}
            </span>
        `;

        badgeGrid.appendChild(card);
    });

    document.getElementById("achievementBadgeCount").textContent =
        unlockedCount;

    document.getElementById("badgeCount").textContent =
        unlockedCount;
}


// ---------------------------------------
// Dashboard
// ---------------------------------------

function updateDashboard() {
    const completedTasks =
        tasks.filter((task) => task.completed).length;

    const taskProgress =
        tasks.length === 0
            ? 0
            : Math.round((completedTasks / tasks.length) * 100);

    const resumeScore =
        Math.round(
            (resumeChecks.length / resumeChecklistData.length) * 100
        );

    const skillScore = skillAnalysis.score || 0;

    const applicationScore =
        Math.min(applications.length * 20, 100);

    const overallProgress =
        Math.round(
            (taskProgress +
                resumeScore +
                skillScore +
                applicationScore) / 4
        );

    document.getElementById("overallProgressNumber").textContent =
        `${overallProgress}%`;

    document.getElementById("overallProgressBar").style.width =
        `${overallProgress}%`;

    document.getElementById("completedTasksNumber").textContent =
        completedTasks;

    document.getElementById("applicationCount").textContent =
        applications.length;

    document.getElementById("careerProgressText").textContent =
        `${overallProgress}%`;

    document.getElementById("careerProgressRing").style.background =
        `conic-gradient(
            var(--primary) ${overallProgress}%,
            var(--surface-soft) ${overallProgress}%
        )`;

    document.getElementById("resumeMiniScore").textContent =
        `${resumeScore}%`;

    document.getElementById("skillMiniScore").textContent =
        `${skillScore}%`;

    document.getElementById("applicationMiniScore").textContent =
        `${applicationScore}%`;

    renderDashboardTasks();
    renderDeadlines();
}


function renderDashboardTasks() {
    const todayTaskList = document.getElementById("todayTaskList");
    const emptyMessage = document.getElementById("dashboardTaskEmpty");

    const today =
        new Date().toISOString().split("T")[0];

    let todayTasks =
        tasks.filter((task) => task.date === today);

    if (todayTasks.length === 0) {
        todayTasks = tasks.slice(0, 4);
    }

    todayTaskList.innerHTML = "";

    if (todayTasks.length === 0) {
        emptyMessage.style.display = "block";
        return;
    }

    emptyMessage.style.display = "none";

    todayTasks.slice(0, 4).forEach((task) => {
        const item = document.createElement("article");

        item.className =
            `today-task ${task.completed ? "completed" : ""}`;

        item.innerHTML = `
            <button class="today-task-check"
                onclick="toggleTask(${task.id})">
                ${task.completed ? '<i class="fa-solid fa-check"></i>' : ""}
            </button>

            <div class="today-task-info">
                <h4>${escapeHTML(task.title)}</h4>
                <span>
                    ${escapeHTML(task.category)} ·
                    ${escapeHTML(task.duration)}
                </span>
            </div>

            <span class="task-priority ${task.priority}">
                ${task.priority}
            </span>
        `;

        todayTaskList.appendChild(item);
    });
}


function renderDeadlines() {
    const deadlineList = document.getElementById("deadlineList");
    const deadlineEmpty = document.getElementById("deadlineEmpty");

    const upcomingApplications =
        [...applications]
            .filter((application) => {
                return calculateDaysLeft(application.deadline) >= 0;
            })
            .sort((first, second) => {
                return (
                    new Date(first.deadline) -
                    new Date(second.deadline)
                );
            })
            .slice(0, 4);

    deadlineList.innerHTML = "";

    if (upcomingApplications.length === 0) {
        deadlineEmpty.style.display = "block";
        return;
    }

    deadlineEmpty.style.display = "none";

    upcomingApplications.forEach((application) => {
        const date = new Date(`${application.deadline}T00:00:00`);
        const daysLeft = calculateDaysLeft(application.deadline);

        const item = document.createElement("article");

        item.className = "deadline-item";

        item.innerHTML = `
            <div class="deadline-date">
                <strong>${date.getDate()}</strong>
                <span>
                    ${date.toLocaleString("en", { month: "short" })}
                </span>
            </div>

            <div class="deadline-info">
                <h4>${escapeHTML(application.role)}</h4>
                <p>${escapeHTML(application.company)}</p>
            </div>

            <span class="deadline-days ${daysLeft <= 3 ? "urgent" : ""}">
                ${daysLeft === 0 ? "Today" : `${daysLeft} days`}
            </span>
        `;

        deadlineList.appendChild(item);
    });
}


// ---------------------------------------
// Utility Functions
// ---------------------------------------

function formatDate(dateValue) {
    if (!dateValue) {
        return "No date";
    }

    return new Date(`${dateValue}T00:00:00`).toLocaleDateString(
        "en-IN",
        {
            day: "numeric",
            month: "short",
            year: "numeric"
        }
    );
}


function calculateDaysLeft(dateValue) {
    const today = new Date();
    const targetDate = new Date(`${dateValue}T23:59:59`);

    const difference =
        targetDate.getTime() - today.getTime();

    return Math.ceil(
        difference / (1000 * 60 * 60 * 24)
    );
}


function escapeHTML(value) {
    const div = document.createElement("div");
    div.textContent = value;
    return div.innerHTML;
}


// ---------------------------------------
// Initial Render
// ---------------------------------------

renderTasks();

renderRoadmapCards();
renderRoadmapDetail();

renderCareerSelector();
renderCurrentSkills();

renderResumeChecklist();
renderApplications();
renderResources();

renderBadges();
updateDashboard();
updateTimerDisplay();