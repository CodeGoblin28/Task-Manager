const taskForm = document.getElementById("taskForm");

let editingTaskId = null;

taskForm.addEventListener("submit", function(e){

    e.preventDefault();

    const task = {

        id: editingTaskId || Date.now(),

        title: taskTitle.value,

        description: taskDescription.value,

        projectId: taskProject.value ? Number(taskProject.value) : null,

        priority: taskPriority.value,

        dueDate: taskDueDate.value,

        labels: taskLabels.value
            .split(",")
            .map(label => label.trim())
            .filter(label => label !== ""),

        completed:false,

        favorite:false

    };

    if(editingTaskId){

        const index = tasks.findIndex(t => t.id === editingTaskId);

        task.completed = tasks[index].completed;
        task.favorite = tasks[index].favorite;

        tasks[index] = task;

        // editingTaskId = null;

        // document.querySelector(".save-task").innerHTML =
        // '<i class="fa-solid fa-floppy-disk"></i> Save Task';

        saveTasks();

    }else{

        addTask(task);

    }

    renderTasks();

    // taskForm.reset();

    closeModal();

});

document.getElementById("clearTasksBtn").addEventListener("click", () => {

    if (!confirm("Delete ALL tasks?")) return;

    tasks = [];

    saveTasks();

    renderTasks();

});

document.getElementById("clearProjectsBtn").addEventListener("click", () => {

    if (!confirm("Delete ALL projects?")) return;

    // Remove project assignment from every task
    tasks.forEach(task => {
        task.projectId = null;
    });

    // Clear project list
    projects = [];

    saveProjects();
    saveTasks();

    renderProjects();
    renderTasks();

});

renderProjects();
renderTasks();
updateDashboard();