function deleteProject(id, deleteTasks = false){

    if(deleteTasks){

        tasks = tasks.filter(task => task.projectId != id);

    }else{

        tasks.forEach(task => {

            if(task.projectId == id){

                task.projectId = null;

            }

        });

    }

    projects = projects.filter(project => project.id != id);

    // If the deleted project is currently selected,
    // return to All Tasks.
    if(currentProject == id){

        currentProject = null;

        pageTitle.textContent = "All Tasks";

    }

    saveTasks();
    saveProjects();

    renderProjects();
    renderTasks();
    updateDashboard();

}


function getProject(id){

    if(id == null) return null;

    return projects.find(project => project.id == id);

}

function addProject(name, color) {

    name = name.trim();

    if (name === "") {
        alert("Project name is required.");
        return;
    }

    const exists = projects.some(project =>
        project.name.toLowerCase() === name.toLowerCase()
    );

    if (exists) {
        alert("Project already exists.");
        return;
    }

    const project = {

        id: Date.now(),

        name,

        color,

        createdAt: new Date().toISOString()

    };

    projects.push(project);

    saveProjects();

    renderProjects();

}