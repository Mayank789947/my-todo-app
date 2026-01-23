import "./styles.css";

import { createNewProject, projectList, setActiveProject } from "./project/manageProject";
import { addTaskToProject, editTaskOnProject, removeTaskFromProject } from "./todos/manageTaskList";
import { initApp, loadContent } from "./ui/dom";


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
        alert("Write project title first");
        return;
    }

    createNewProject(projectTitle.trim());
    loadContent();
});


addTaskBtn.addEventListener("click", () => {
    dialog.showModal();
})

form.addEventListener("submit", (e) => {
    e.preventDefault();
    HandleAddTaskForm();
});

cancelBtn.addEventListener("click", (e) => {
    e.preventDefault();
    dialog.close();
})

document.addEventListener("DOMContentLoaded", () => {
    createNewProject("Default");

    addTaskToProject("Gym", "Go to gym tomorrow","2026-01-24", "Medium");
    addTaskToProject("Meeting", "Have a meeting Post Lunch", "2026-01-24", "High");

    loadContent();
});

export { form, dialog };