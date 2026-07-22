const taskList = document.getElementById("taskList");

const totalTasksCard = document.getElementById("totalTasks");
const completedTasksCard = document.getElementById("completedTasks");
const pendingTasksCard = document.getElementById("pendingTasks");
const overdueTasksCard = document.getElementById("overdueTasks");

const sidebarTotalTasks = document.getElementById("sidebarTotalTasks");
const sidebarCompletedTasks = document.getElementById("sidebarCompletedTasks");
const sidebarPendingTasks = document.getElementById("sidebarPendingTasks");

const searchInput = document.getElementById("searchInput");
const priorityFilter = document.getElementById("filterPriority");

const pageTitle = document.getElementById("pageTitle");

const projectList = document.getElementById("projectList");

const taskProject = document.getElementById("taskProject");

const filterButtons = {
    all: document.getElementById("filterAll"),
    today: document.getElementById("filterToday"),
    important: document.getElementById("filterImportant"),
    completed: document.getElementById("filterCompleted"),
};

let searchText = "";
let currentFilter = "all";
let currentPriority = "all"; 


filterButtons.all.onclick = ()=>setFilter("all");

filterButtons.today.onclick = ()=>setFilter("today");

filterButtons.important.onclick = ()=>setFilter("important");

filterButtons.completed.onclick = ()=>setFilter("completed");


searchInput.addEventListener("input", () => {
    searchText = searchInput.value.toLowerCase();
    renderTasks();
});

priorityFilter.addEventListener("change", () => {
    currentPriority = priorityFilter.value;
    renderTasks();
});

const projectName = document.getElementById("projectName");
const projectColor = document.getElementById("projectColor");

let currentProject = null;

function filterByProject(projectId){

    currentProject = projectId;

    pageTitle.textContent =
        getProject(projectId).name;

    renderTasks();

}

projectName.addEventListener("input", () => {

    previewName.textContent =
        projectName.value || "Project Name";

});

projectColor.addEventListener("input", () => {

    previewDot.style.background =
        projectColor.value;

});


function renderTasks() {

    taskList.innerHTML = "";

    const today = new Date();

    today.setHours(0,0,0,0);


    let filtered = tasks.filter(task=>{

        const projectName =
            task.projectId
                ? (getProject(task.projectId)?.name || "")
                : "";

        const searchableText = [
            task.title,
            task.description,
            projectName,
            ...(task.labels || [])
        ]
        .join(" ")
        .toLowerCase();

        const matchesSearch = searchableText.includes(searchText);

        if(!matchesSearch) return false;

        if(currentProject !== null){

            if(task.projectId != currentProject){

                return false;

            }

        }

        switch(currentFilter){

            case "today":
                // Show every task that is NOT completed
                if (task.completed) return false;
                break;

            case "important":
                if(!task.favorite) return false;
                break;

            case "completed":
                if(!task.completed) return false;
                break;

            case "upcoming":
                if(!task.dueDate || new Date(task.dueDate) <= today) return false;
                break;
        }

        if (
            currentPriority !== "all" &&
            task.priority.toLowerCase() !== currentPriority
        ) {
            return false;
        }

        return true;
    });

    if(filtered.length === 0){

        taskList.innerHTML = `
            <div class="empty-state">
                <i class="fa-solid fa-list-check"></i>
                <h3>No Tasks Found</h3>
                <p>Try another search or create a new task.</p>
            </div>
        `;

        updateDashboard();
        return;
    }

    // Sort tasks by status before displaying
    filtered.sort((a, b) => {

        // Favorites first
        if (a.favorite !== b.favorite) {
            return b.favorite - a.favorite;
        }

        // Completed last
        if (a.completed !== b.completed) {
            return a.completed - b.completed;
        }

        // Keep original order for everything else
        return b.id - a.id;
    });

    filtered.forEach(task => {
        taskList.innerHTML += createTaskCard(task);
    });

    updateDashboard();

}

function createTaskCard(task){

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const isOverdue =
        !task.completed &&
        task.dueDate &&
        new Date(task.dueDate) < today;

    let statusClass = "default";

    if (task.completed) {
        statusClass = "completed";
    } else if (isOverdue) {
        statusClass = "overdue";
    } else if (task.favorite) {
        statusClass = "favorite";
    }

    return `

    <div class="task-card ${statusClass}">

        <div class="task-left">

            <input
                type="checkbox"
                ${task.completed ? "checked" : ""}
                onchange="toggleComplete(${task.id})">

            <div>

                <h3>${task.title}</h3>

                <p>${task.description}</p>

                <div class="task-info">

                    <span>
                        <i class="fa-solid fa-calendar"></i>
                        ${task.dueDate || "No Due Date"}
                    </span>

                    <span class="priority ${task.priority.toLowerCase()}">
                        ${task.priority}
                    </span>

                    <span class="project-tag">
                        ${task.projectId
                            ? `<span class="project-tag">
                                    ${getProject(task.projectId)?.name}
                            </span>`
                            : "" || "Undesignated"
                        }
                    </span>

                    ${
                        task.labels && task.labels.length
                        ? task.labels.map(label => `
                            <span class="label-tag">
                                #${label}
                            </span>
                        `).join("")
                        : ""
                    }

                </div>

            </div>

        </div>

        <div class="task-actions">

            <button onclick="toggleFavorite(${task.id})">
                <i class="fa-${task.favorite ? "solid" : "regular"} fa-star"></i>
            </button>

            <button onclick="editTask(${task.id})">
                <i class="fa-solid fa-pen"></i>
            </button>

            <button onclick="deleteTask(${task.id})">
                <i class="fa-solid fa-trash"></i>
            </button>

        </div>

    </div>

    `;

}

function updateDashboard(){

    const total = tasks.length;

    const completed = tasks.filter(task => task.completed).length;

    const pending = tasks.filter(task => !task.completed).length;

    const today = new Date();

    today.setHours(0,0,0,0);

    const overdue = tasks.filter(task => {

        if(task.completed) return false;

        if(!task.dueDate) return false;

        return new Date(task.dueDate) < today;

    }).length;

    totalTasksCard.textContent = total;

    completedTasksCard.textContent = completed;

    pendingTasksCard.textContent = pending;

    overdueTasksCard.textContent = overdue;

    // Sidebar Statistics
    sidebarTotalTasks.textContent = total;
    sidebarCompletedTasks.textContent = completed;
    sidebarPendingTasks.textContent = pending;

}

function setFilter(filter){

    currentFilter = filter;

    currentProject = null;

    Object.values(filterButtons)
        .filter(Boolean)
        .forEach(button => button.classList.remove("active"));

    filterButtons[filter]?.classList.add("active");

    const titles = {
        all: "All Tasks",
        today: "Pending Tasks",
        important: "Important Tasks",
        completed: "Completed Tasks"
    };

    pageTitle.textContent = titles[filter];

    renderTasks();

}

function renderProjects(){

    if(projects.length === 0){

        projectList.innerHTML = `
            <li class="empty-projects">
                No projects yet
            </li>
        `;

        taskProject.innerHTML =
            `<option value="">No Project</option>`;

        return;
    }


    projects.forEach(project => {

        const count = tasks.filter(task =>
            task.projectId == project.id
        ).length;

        projectList.innerHTML += `
            <li>

                <div
                    class="project-info"
                    onclick="filterByProject(${project.id})">

                    <span
                        class="dot"
                        style="background:${project.color}">
                    </span>

                    ${project.name}

                </div>

                <div class="project-right">

                    <span class="project-count">

                        ${count}

                    </span>

                    <button

                        class="delete-project"

                        onclick="event.stopPropagation();openDeleteProjectModal(${project.id})">

                        <i class="fa-solid fa-xmark"></i>

                    </button>

                </div>

            </li>
        `;

        taskProject.innerHTML += `
            <option value="${project.id}">
                ${project.name}
            </option>
        `;
    });

}

