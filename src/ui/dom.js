import { dialog, form, setEditingTodoId } from "..";
import { getActiveProject, projectList, setActiveProject } from "../project/manageProject";
import { removeTaskFromProject } from "../todos/manageTaskList";


const projectContainer = document.querySelector(".projectList");
const taskContainer = document.querySelector(".todos");


function createTaskCard(todo) {
    const todoCard = document.createElement("div");
    todoCard.classList.add("todo-card");
    todoCard.dataset.todoId = todo.id;

    const cardTopDetails = document.createElement("div");
    cardTopDetails.classList.add("card-top-details");

    const todoInfo = document.createElement("div");
    todoInfo.classList.add("todo-info");

    const todoTitle = document.createElement("p");
    todoTitle.textContent = todo.title;

    const moreInfo = document.createElement("div");
    moreInfo.classList.add("more-info", "hidden");

    const descriptionText = document.createElement("p");
    descriptionText.textContent = todo.description;

    const todoPriority = document.createElement("p");
    todoPriority.textContent = `Priority: ${todo.priority}`;
    todoPriority.classList.add("priority-info");

    const todoButtons = document.createElement("div");
    todoButtons.classList.add("todo-buttons");

    const editBtn = document.createElement("button");
    editBtn.textContent = "Edit";
    editBtn.classList.add("btn", "edit-btn");

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.classList.add("btn", "delete-btn");

    todoInfo.append(todoTitle);
    todoButtons.append(editBtn, deleteBtn);
    cardTopDetails.append(todoInfo, todoButtons);
    moreInfo.append(descriptionText, todoPriority);
    todoCard.append(cardTopDetails, moreInfo);

    todoCard.addEventListener("click", (e) => {
        if (e.target.closest(".todo-buttons")) return;
        moreInfo.classList.toggle("hidden");
    });

    editBtn.addEventListener("click", (e) => {
        e.stopPropagation();


        setEditingTodoId(todo.id);

        // pre-fill form
        form.elements["title"].value = todo.title;
        form.elements["description"].value = todo.description;
        form.elements["due-date"].value = todo.dueDate || "";
        form.elements["priority"].value = todo.priority.toLowerCase();

        dialog.showModal();

    });


    deleteBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        const todoCard = e.target.closest(".todo-card");
        const todoId = todoCard.dataset.todoId;

        removeTaskFromProject(todoId);
        populateTasks();
    })

    return todoCard;
}


function populateTasks() {
    taskContainer.innerHTML = "";

    const currentProject = getActiveProject();
    if (!currentProject) return;

    currentProject.todos.forEach(todo => {
        taskContainer.appendChild(createTaskCard(todo));
    });


}

function createProjectCard(project) {
    const projectCard = document.createElement("div");
    projectCard.classList.add("project-name-card");
    projectCard.textContent = project.title;
    projectCard.dataset.id = project.id;

    projectCard.addEventListener("click", () => {
        setActiveProject(project.id);
        populateProjectCard(); // 👈 re-render project list
        populateTasks();
    });

    return projectCard;
}


function populateProjectCard() {
    projectContainer.innerHTML = "";

    projectList.forEach(project => {
        projectContainer.appendChild(createProjectCard(project));
    });
}

export function initApp() {
    if (projectList.length > 0) {
        setActiveProject(projectList[0].id);
    }
}

export function loadContent() {
    populateProjectCard();
    populateTasks();
}
