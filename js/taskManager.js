

function addTask(task) {

    tasks.push(task);

    saveTasks();

}

function deleteTask(id) {

    if (!confirm("Delete Task?")) return;

    tasks = tasks.filter(task => task.id !== id);

    saveTasks();

    renderTasks();

}

function editTask(id){

    const task = tasks.find(task => task.id === id);

    if(!task) return;

    editingTaskId = id;

    taskTitle.value = task.title;
    taskDescription.value = task.description;
    taskProject.value = task.projectId ?? "";
    taskPriority.value = task.priority;
    taskDueDate.value = task.dueDate;
    taskLabels.value = (task.labels || []).join(", ");

    document.querySelector(".modal-header h2").textContent = "Edit Task";

    document.querySelector(".save-task").innerHTML =
        '<i class="fa-solid fa-floppy-disk"></i> Update Task';

    openModal();

}

function toggleComplete(id) {

    const task = tasks.find(task => task.id === id);

    if(task){

        task.completed = !task.completed;

    }

    saveTasks();

    renderTasks();

}

function toggleFavorite(id){

    const task = tasks.find(task => task.id === id);

    if(task){

        task.favorite = !task.favorite;

    }

    saveTasks();

    renderTasks();

}