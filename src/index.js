import "./styles.css";

import { createNewProject, getActiveProject, projectList, setActiveProject } from "./project/manageProject";
import { addTaskToProject, editTaskOnProject } from "./todos/manageTaskList";
import { loadContent } from "./ui/dom";
import { Project } from "./project/project";
import { getStorageData } from "./localstorage";


const dialog = document.querySelector(".dialog");
const addProjectBtn = document.querySelector(".add-project");
const addTaskBtn = document.querySelector(".add-task");
const cancelBtn = document.querySelector(".cancel");
const form = document.querySelector("#myForm");

let editingTodoId = null;

export function setEditingTodoId(id) {
    editingTodoId = id;
}

export function getEditingTodoId() {
    return editingTodoId;
}

export function clearEditingTodoId() {
    editingTodoId = null;
}


function HandleAddTaskForm() {
    if (!form.checkValidity()) {
        form.reportValidity();
        return;
    }

    const formData = new FormData(form);

    const taskData = {
        title: formData.get("title").trim(),
        description: formData.get("description").trim(),
        dueDate: formData.get("due-date"),
        priority: formData.get("priority")
    };

    const editingId = getEditingTodoId();

    if (editingId) {
        editTaskOnProject(editingId, taskData);
        clearEditingTodoId();
    } else {
        addTaskToProject(
            taskData.title,
            taskData.description,
            taskData.dueDate,
            taskData.priority
        );
    }

    form.reset();
    dialog.close();
    loadContent();
}


addProjectBtn.addEventListener("click", () => {
    const projectTitle = prompt("Enter new project name");

    if (projectTitle === null) {
        return;
    }

    if (projectTitle.trim() === "") {
        alert("Please enter project title first");
        return;
    }

    createNewProject(projectTitle.trim());
    loadContent();
});


addTaskBtn.addEventListener("click", () => {
    form.reset();
    dialog.showModal();
    document.body.classList.add("filter");
})

form.addEventListener("submit", (e) => {
    e.preventDefault();
    HandleAddTaskForm();
    document.body.classList.remove("filter");
});

cancelBtn.addEventListener("click", (e) => {
    e.preventDefault();
    document.body.classList.remove("filter");
    dialog.close();
})

window.addEventListener("keydown", (e) => {
    if(e.key === "Escape") {
     document.body.classList.remove("filter");
    }
})

const dueDateInput = document.querySelector("#due-date");
dueDateInput.addEventListener("click", (e) => {
   e.target.showPicker();
})

document.addEventListener("DOMContentLoaded", () => {
    const savedData = getStorageData();

    if (savedData) {
        const restoredProjects = savedData.projectList.map(project =>
            Project.fromStorage(project)
        );

        projectList.push(...restoredProjects);
        setActiveProject(savedData.activeProjectId);
    } else {
        createNewProject("Default");
    }

    loadContent();

});


export { form, dialog };