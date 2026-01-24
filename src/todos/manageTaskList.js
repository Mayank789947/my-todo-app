import { getActiveProject, saveState } from "../project/manageProject";
import { Task } from "./task";

export function addTaskToProject(title, description, dueDate, priority) {
    const activeProject = getActiveProject();

    if (!activeProject) {
        console.error("No active project");
        return;
    }

    const newTask = new Task(title, description, dueDate, priority);
    activeProject.todos.push(newTask);

    saveState();
}


export function editTaskOnProject(todoId, updatedData) {
    const project = getActiveProject();

    const todo = project.todos.find(t => t.id === todoId);
    if (!todo) return;

    todo.title = updatedData.title;
    todo.description = updatedData.description;
    todo.dueDate = updatedData.dueDate;
    todo.priority = updatedData.priority;

    saveState();
}

export function removeTaskFromProject(taskId) {
    const activeProject = getActiveProject();
    const index = activeProject.todos.findIndex(todo => todo.id === taskId);

    if (index !== -1) {
        activeProject.todos.splice(index, 1);
        saveState();
    }
}
