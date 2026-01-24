import { setStorageData } from "../localstorage";
import { Project } from "./project";

export const projectList = [];
let activeProjectId = null;

export function createNewProject(title) {
    const newProject = new Project(title);

    projectList.push(newProject);

    // Set newly created project as active
    activeProjectId = newProject.id;
    saveState();
    return newProject;
}


export function setActiveProject(projectId) {
    activeProjectId = projectId;
    saveState();
}

export function getActiveProject() {
    return projectList.find(project => project.id === activeProjectId) || null;
}

export function getActiveProjectId() {
    return activeProjectId;
}

export function saveState() {
    setStorageData({
        projectList,
        activeProjectId: getActiveProjectId()
    })
}

export function removeProject(projectId) {
    const index = projectList.findIndex(p => p.id === projectId);
    if (index === -1) return;

    if (projectList.length === 1) {
        alert("At least one project is required");
        return;
    }

    projectList.splice(index, 1);

    // If deleted project was active
    if (activeProjectId === projectId) {
        activeProjectId = projectList.length
            ? projectList[0].id
            : null;
    }


    saveState();
}
