import { dialog, form, setEditingTodoId } from "..";
import { getActiveProject, projectList, removeProject, setActiveProject } from "../project/manageProject";
import { removeTaskFromProject } from "../todos/manageTaskList";


const projectContainer = document.querySelector(".projectList");
const taskContainer = document.querySelector(".todos");

const rightBtnContainer = document.querySelector(".right-btn-row");
const currentProjectTitle = document.createElement("h2");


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
    if(todo.priority === "high") {
        todoPriority.classList.add("priority-info-high", "priority-info");
        cardTopDetails.classList.add("priority-info-high-border");
        moreInfo.classList.add("priority-info-high-border", "more-info-high-top-border");
    } else if(todo.priority === "medium") {
        todoPriority.classList.add("priority-info-medium", "priority-info");
        cardTopDetails.classList.add("priority-info-medium-border");
        moreInfo.classList.add("priority-info-medium-border", "more-info-medium-top-border");
    } else {
        todoPriority.classList.add("priority-info");
        cardTopDetails.classList.add("priority-info-low-border");
        moreInfo.classList.add("priority-info-low-border", "more-info-low-top-border");
    }

    const dueDateText = document.createElement("span");
    dueDateText.textContent = todo.dueDate;

    const todoButtons = document.createElement("div");
    todoButtons.classList.add("todo-buttons");

    const editBtn = document.createElement("button");
    editBtn.textContent = "Edit";
    editBtn.classList.add("btn", "edit-btn");

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.classList.add("btn", "delete-btn");

    todoInfo.append(todoTitle);
    todoButtons.append(dueDateText, editBtn, deleteBtn);
    cardTopDetails.append(todoInfo, todoButtons);
    moreInfo.append(descriptionText, todoPriority);
    todoCard.append(cardTopDetails, moreInfo);

    todoCard.addEventListener("click", (e) => {
        if (e.target.closest(".todo-buttons")) return;
        moreInfo.classList.toggle("hidden");
    });

    editBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        document.body.classList.add("filter");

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

    if(currentProject.todos.length === 0) {
            const emptyTaskMessage = document.createElement("div");
            emptyTaskMessage.classList.add("message");
            emptyTaskMessage.textContent = "No tasks yet. Create one by click on the ADD NEW TASK button";
            taskContainer.appendChild(emptyTaskMessage);
        }

    currentProject.todos.forEach(todo => {
        taskContainer.appendChild(createTaskCard(todo));
    });
}

function createProjectCard(project) {
    const projectCard = document.createElement("div");
    projectCard.classList.add("project-name-card");
    projectCard.dataset.id = project.id;

    const activeProject = getActiveProject();

    currentProjectTitle.textContent = `${activeProject.title}`;
    currentProjectTitle.classList.add("current-project-title");
    rightBtnContainer.prepend(currentProjectTitle);

    if (activeProject && activeProject.id === project.id) {
        projectCard.classList.add("active");
    }

    const title = document.createElement("span");
    title.textContent = project.title;

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "✖";
    deleteBtn.classList.add("delete-project-btn");

    projectCard.append(title, deleteBtn);

    projectCard.addEventListener("click", () => {
        setActiveProject(project.id);
        populateProjectCard();
        populateTasks();
    });

    deleteBtn.addEventListener("click", (e) => {
        e.stopPropagation();

        const confirmed = confirm(
            `Delete project "${project.title}"?`
        );
        if (!confirmed) return;

        removeProject(project.id);
        loadContent();
    });

    return projectCard;
}

function populateProjectCard() {
    projectContainer.innerHTML = "";

    projectList.forEach(project => {
        projectContainer.appendChild(createProjectCard(project));
    });
}

export function loadContent() {
    populateProjectCard();
    populateTasks();
}

