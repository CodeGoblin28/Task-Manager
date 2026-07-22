const TASK_STORAGE = "tasks";
const PROJECT_STORAGE = "projects";

let tasks = loadTasks();
let projects = loadProjects();

function loadTasks() {
    return JSON.parse(localStorage.getItem(TASK_STORAGE)) || [];
}

function saveTasks() {
    localStorage.setItem(TASK_STORAGE, JSON.stringify(tasks));
}

function loadProjects() {

    return JSON.parse(localStorage.getItem(PROJECT_STORAGE)) || [];

}

function saveProjects(){

    localStorage.setItem(PROJECT_STORAGE, JSON.stringify(projects));

}