const modal = document.getElementById("taskModal");

const openBtn = document.getElementById("openTaskModal");

const closeBtn = document.getElementById("closeTaskModal");

function openModal() {
    modal.classList.add("show");
}

function closeModal() {
    modal.classList.remove("show");
    resetTaskForm();
}

function resetTaskForm() {
    editingTaskId = null;

    taskForm.reset();

    taskProject.value = "";
    taskPriority.value = "Medium";
    taskLabels.value = "";

    document.querySelector(".modal-header h2").textContent = "Add New Task";

    document.querySelector(".save-task").innerHTML =
        '<i class="fa-solid fa-floppy-disk"></i> Save Task';
}

openBtn.addEventListener("click", openModal);

closeBtn.addEventListener("click", closeModal);

window.addEventListener("click", (e) => {
    if (e.target === modal) {
        closeModal();
    }
});




const projectModal = document.getElementById("projectModal");

const openProjectBtn =
document.getElementById("openProjectModal");

const closeProjectBtn =
document.getElementById("closeProjectModal");

const projectForm =
document.getElementById("projectForm");

function openProjectModal(){

    projectModal.classList.add("show");

}

function closeProjectModal(){

    projectModal.classList.remove("show");

    projectForm.reset();

    projectColor.value = "#3b82f6";

}

openProjectBtn.onclick = openProjectModal;

closeProjectBtn.onclick = closeProjectModal;

window.addEventListener("click",e=>{

    if(e.target===projectModal){

        closeProjectModal();

    }

});

projectForm.addEventListener("submit",e=>{

    e.preventDefault();

    addProject(

        projectName.value,

        projectColor.value

    );

    closeProjectModal();

});




const deleteProjectModal =
document.getElementById("deleteProjectModal");

const closeDeleteProjectModal =
document.getElementById("closeDeleteProjectModal");

const cancelDeleteProject =
document.getElementById("cancelDeleteProject");

let deletingProjectId = null;

function openDeleteProjectModal(id){

    deletingProjectId = id;

    const project = getProject(id);

    const total = tasks.filter(
        t => t.projectId == id
    ).length;

    document.getElementById("deleteProjectText").innerHTML =

        `<b>${project.name}</b> contains <b>${total}</b> task${total!=1?"s":""}.<br><br>
        Choose what you would like to do.`;

    deleteProjectModal.classList.add("show");

}

function closeDeleteModal(){

    deletingProjectId = null;

    deleteProjectModal.classList.remove("show");

}

closeDeleteProjectModal.onclick = closeDeleteModal;

cancelDeleteProject.onclick = closeDeleteModal;

window.addEventListener("click",e=>{

    if(e.target===deleteProjectModal){

        closeDeleteModal();

    }

});

document.getElementById("deleteProjectTasksBtn").onclick=()=>{

    deleteProject(deletingProjectId,true);

    closeDeleteModal();

};

document.getElementById("keepProjectTasksBtn").onclick=()=>{

    deleteProject(deletingProjectId,false);

    closeDeleteModal();

};