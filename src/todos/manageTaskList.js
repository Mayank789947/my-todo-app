import { projectList } from "../project/manageProject";
import { getActiveProject } from "../project/projectState";
import { Task } from "./task";

export function addTaskToProject(title, description) {
    const newTask = new Task(title, description);
    
    const activeProject = getActiveProject();
    activeProject.todos.push(newTask);
    console.log(projectList);
}

export function editTaskOnProject(taskId) {
    const activeProject = getActiveProject();
   
    const task = activeProject.todos.find(todo => todo.id === taskId);
    console.log(task.title, task.description, task.id);
}

export function removeTaskFromProject(taskId) {
    const activeProject = getActiveProject();

    const taskIndex = activeProject.todos.findIndex(todo => todo.id === taskId);
    activeProject.todos.splice(taskIndex, 1);
}